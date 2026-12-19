// Redeploy marker 2026-12-19: shared resolver / journey2 / promoTerms changed (V2 offers).
import { isCronSecret } from "../_shared/cronSecret.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { perfServe } from "../_shared/perfLog.ts";
import {
  itemiseInvoice,
  buildInvoicePdfBytes,
  customerPdfExtras,
  DD_MANDATE_PDF_COLUMNS,
  internalEmailHeaders,
  invokeErrorDetail,
  mandatePdfExtras,
  PROFILE_PDF_COLUMNS,
  sha256Hex,
  nextAnchorBillingDate,
  poundsToMinor,
  type RawLine,
  type VatMode,
} from "../_shared/billingHelpers.ts";
import { assertServiceLive } from "../_shared/billingGate.ts";
import { buildContractMonthlyLines } from "../_shared/contractMonthlyLines.ts";
import { mergeReferralCredit, parseReferralCreditRows } from "../_shared/referralCredit.ts";
import { parsePromoTerms, promoBillLines, type PromoTerms } from "../_shared/promoTerms.ts";
import { billReadyText, sendCustomerSms } from "../_shared/customerSms.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-cron-secret",
};

/**
 * Service-driven recurring monthly billing.
 * Called by the daily invoice-generation cron and by the legacy
 * generate-invoices delegate. Picks up services whose
 * `next_billing_date <= today`, creates one invoice per service per period
 * (guarded by the unique index `invoices_service_period_unique`),
 * generates a PDF, creates a Worldpay payment request for invoice_link
 * customers OR handles DD safely, sends one email, and advances
 * `services.next_billing_date` using the anchor helper (correctly handles
 * billing days 29/30/31 by clamping to the month's last valid day).
 */
Deno.serve(perfServe("process-recurring-billing", async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  const cronSecret = req.headers.get("x-cron-secret");
  if (!(await isCronSecret(cronSecret))) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  );

  const today = new Date().toISOString().slice(0, 10);
  const appOrigin = Deno.env.get("PUBLIC_APP_ORIGIN") ?? "https://www.occta.co.uk";
  const dashboardUrl = `${appOrigin}/dashboard`;

  const fmtDate = (iso: string) => {
    try {
      return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB",
        { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
    } catch { return iso; }
  };
  const fmtInclusivePeriod = (startIso: string, endExclusiveIso: string) => {
    const end = new Date(endExclusiveIso + "T00:00:00Z");
    end.setUTCDate(end.getUTCDate() - 1);
    return `${fmtDate(startIso)} to ${fmtDate(end.toISOString().slice(0, 10))}`;
  };

  // Pull due active services. Limit per run to keep the function bounded.
  const { data: services, error } = await supabase
    .from("services")
    .select("id, user_id, order_id, service_type, plan_name, price_monthly, billing_anchor_day, next_billing_date, contract_summary_id, status, billing_enabled, service_address")
    .eq("status", "active")
    .eq("billing_enabled", true)
    .lte("next_billing_date", today)
    .not("next_billing_date", "is", null)
    .limit(100);

  if (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const results: any[] = [];

  for (const svc of services ?? []) {
    try {
      // Two-doc billing gate. Legacy flow (flag off) is unchanged.
      const gate = await assertServiceLive({
        orderId: (svc as any).order_id,
        serviceId: svc.id,
        supabaseUrl: Deno.env.get("SUPABASE_URL")!,
        serviceRoleKey: Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
      });
      if (!gate.allowed) {
        results.push({ service_id: svc.id, skipped: `billing_gate:${gate.reason}` });
        continue;
      }
      const anchor = Number(svc.billing_anchor_day ?? 1);
      const periodStart = svc.next_billing_date as string;
      // period_end is exclusive = next anchor strictly after period_start.
      const dayAfterStart = (() => {
        const d = new Date(periodStart + "T00:00:00Z");
        d.setUTCDate(d.getUTCDate() + 1);
        return d.toISOString().slice(0, 10);
      })();
      const periodEnd = nextAnchorBillingDate(dayAfterStart, anchor);

      // ── Determine VAT mode and recurring add-ons from accepted CS snapshot ──
      let vatMode: VatMode = "inclusive";
      let monthlyMinor = poundsToMinor(svc.price_monthly);
      let contractAddons: Array<{ id?: string; label?: string; monthly?: number }> = [];
      let promoTerms: PromoTerms | null = null;
      if (svc.contract_summary_id) {
        const { data: cs } = await supabase.from("contract_summaries")
          // "*" so billing keeps working even before the promo_terms column exists.
          .select("*")
          .eq("id", svc.contract_summary_id).maybeSingle();
        promoTerms = parsePromoTerms(cs?.promo_terms);
        contractAddons = Array.isArray(cs?.selected_addons)
          ? (cs.selected_addons as Array<{ id?: string; label?: string; monthly?: number }>)
          : [];
        if (cs?.customer_type === "business") {
          vatMode = "exclusive";
          monthlyMinor = poundsToMinor(cs.business_monthly_ex_vat ?? svc.price_monthly);
        } else {
          vatMode = "inclusive";
          monthlyMinor = poundsToMinor(cs?.monthly_price_incl_vat ?? svc.price_monthly);
        }
      }
      if (!monthlyMinor || monthlyMinor <= 0) {
        throw new Error("monthly_price_missing");
      }

      // Any existing non-cancelled invoice for this service/period/type wins.
      const invoiceType = "monthly";
      const { data: existingInv } = await supabase
        .from("invoices")
        .select("id, invoice_number, status, total, issue_date, due_date, pdf_storage_key, email_sent_at")
        .eq("service_id", svc.id)
        .eq("billing_period_start", periodStart)
        .eq("billing_period_end", periodEnd)
        .eq("invoice_type", invoiceType)
        .neq("status", "cancelled")
        .maybeSingle();

      // Already settled outside this run (e.g. a Direct Debit collection
      // reconciled by an admin before a retry): never re-email it or move its
      // status back to sent/awaiting collection — just move the cursor on.
      if (existingInv && (existingInv.status === "paid" || existingInv.status === "void")) {
        await supabase.from("services").update({ next_billing_date: periodEnd }).eq("id", svc.id);
        results.push({ service_id: svc.id, invoice_id: existingInv.id, skipped: `invoice_${existingInv.status}` });
        continue;
      }

      // Load customer + payment method context.
      const { data: profile } = await supabase
        .from("profiles")
        .select(PROFILE_PDF_COLUMNS)
        .eq("id", svc.user_id).maybeSingle();
      const recipientEmail = profile?.email ?? "";
      const customerName = profile?.full_name ?? "Customer";
      const accountNumber = profile?.account_number ?? "";
      if (!recipientEmail) throw new Error("customer_email_missing");

      let pmMethod: string | null = null;
      let ddStatus: string | null = null;
      if (svc.order_id) {
        const { data: ord } = await supabase.from("orders")
          .select("payment_method_id")
          .eq("id", svc.order_id).maybeSingle();
        if (ord?.payment_method_id) {
          const { data: pm } = await supabase.from("payment_methods")
            .select("method, dd_setup_status").eq("id", ord.payment_method_id).maybeSingle();
          pmMethod = pm?.method ?? null;
          ddStatus = pm?.dd_setup_status ?? null;
        }
      } else {
        // Legacy-approved services have no order, so no payment_methods row:
        // they pay by the customer's active Direct Debit mandate, if any.
        const { data: legacyMandate } = await supabase.from("dd_mandates")
          .select("id").eq("user_id", svc.user_id).eq("status", "active").limit(1).maybeSingle();
        if (legacyMandate) {
          pmMethod = "direct_debit";
          ddStatus = "active";
        }
      }
      const { data: activeMandate } = pmMethod === "direct_debit"
        ? await supabase.from("dd_mandates").select(DD_MANDATE_PDF_COLUMNS)
          .eq("user_id", svc.user_id).eq("status", "active").limit(1).maybeSingle()
        : { data: null };
      const ddActive = !!activeMandate && ddStatus === "active";

      const periodLabel = `${fmtInclusivePeriod(periodStart, periodEnd)} (billed in advance)`;
      // Contract-selected monthly add-ons are itemised out of the contracted
      // monthly price, which already includes them — never added on top.
      const rawLines: RawLine[] = buildContractMonthlyLines({
        serviceDescription: `${svc.plan_name ?? svc.service_type} — monthly service`,
        contractMonthlyMinor: monthlyMinor,
        addons: contractAddons,
        periodLabel,
        vatMode,
        vatRate: 20,
      }).lines;

      // V2 intro offer / set-up credit: count full monthly bills already issued
      // for this service before this period (a first part-month bill is not counted).
      if (promoTerms) {
        const { count: priorMonthlyBills, error: priorErr } = await supabase
          .from("invoices")
          .select("id", { count: "exact", head: true })
          .eq("service_id", svc.id)
          .eq("invoice_type", "monthly")
          .lt("billing_period_start", periodStart)
          .not("status", "in", "(cancelled,void)");
        if (priorErr) throw new Error(`promo_bill_count_failed:${priorErr.message}`);
        rawLines.push(...promoBillLines({
          promo: promoTerms,
          billKind: "monthly",
          priorMonthlyBills: Number(priorMonthlyBills ?? 0),
          periodLabel,
        }));
      }

      const baseTotals = itemiseInvoice(rawLines, vatMode, 20);
      let totals = baseTotals;

      // Refer-a-friend credit already on an existing invoice for this period.
      // Read-only: credit is only ever added when the invoice is first created.
      if (existingInv) {
        const { data: credited, error: creditErr } = await supabase.rpc("referral_apply_credit_to_invoice", { p_invoice: existingInv.id, p_apply: false });
        if (creditErr) throw new Error(`referral_credit_failed:${creditErr.message}`);
        totals = mergeReferralCredit(baseTotals, parseReferralCreditRows(credited));
      }

      // An invoice already issued for this period keeps its own amounts; never
      // email totals that differ from what was stored on it.
      if (existingInv && !existingInv.email_sent_at &&
          Math.round(Number(existingInv.total) * 100) !== totals.total_gross_minor) {
        throw new Error(`existing_invoice_total_mismatch:${existingInv.invoice_number}`);
      }

      let invoiceId = existingInv?.id ?? null;
      // Issue/due dates are fixed when the invoice is created; a retry on a
      // later day must render the same dates on the PDF and email.
      const issueDate: string = existingInv?.issue_date ?? today;
      const dueDateIso: string = existingInv?.due_date ??
        new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10);
      let invoiceNumber = existingInv?.invoice_number ?? null;
      let invoiceStatus = existingInv?.status ?? null;
      let pdfStorageKey: string | null = existingInv?.pdf_storage_key ?? null;
      const alreadyEmailed = !!existingInv?.email_sent_at;

      if (!invoiceId) {
        const { data: invNumData } = await supabase.rpc("generate_invoice_number");
        invoiceNumber = invNumData || `INV-${Date.now().toString(36).toUpperCase()}`;
        invoiceStatus = "draft";

        const { data: inv, error: invErr } = await supabase.from("invoices").insert({
          user_id: svc.user_id,
          service_id: svc.id,
          order_id: svc.order_id,
          invoice_number: invoiceNumber,
          status: invoiceStatus,
          issue_date: issueDate,
          due_date: dueDateIso,
          billing_period_start: periodStart,
          billing_period_end: periodEnd,
          invoice_type: invoiceType,
          subtotal: totals.subtotal_net_minor / 100,
          vat_total: totals.vat_total_minor / 100,
          vat_enabled: true,
          vat_rate: totals.vat_rate,
          total: totals.total_gross_minor / 100,
          notes: `Monthly invoice for billing period ${periodStart} to ${periodEnd} (billed in advance)`,
        }).select("id").single();
        if (invErr) throw invErr;
        invoiceId = inv.id;

        await supabase.from("invoice_lines").insert(
          totals.lines.map((l) => ({
            invoice_id: invoiceId,
            description: l.period_label ? `${l.description} (${l.period_label})` : l.description,
            qty: 1,
            unit_price: l.gross_minor / 100,
            line_total: l.gross_minor / 100,
            vat_rate: l.vat_rate,
          })),
        );

        // Apply any approved refer-a-friend credit while the invoice is still a
        // draft. The database writes the negative lines, the ledger and the new
        // totals together; we mirror the same lines onto the PDF and email.
        const { data: credited, error: creditErr } = await supabase.rpc("referral_apply_credit_to_invoice", { p_invoice: invoiceId });
        if (creditErr) throw new Error(`referral_credit_failed:${creditErr.message}`);
        totals = mergeReferralCredit(baseTotals, parseReferralCreditRows(credited));
      }
      const total = totals.total_gross_minor / 100;

      // PDF (idempotent)
      if (!pdfStorageKey) {
        const pdfBytes = buildInvoicePdfBytes({
          invoiceNumber: invoiceNumber!, accountNumber, customerName,
          issueDate,
          dueDate: dueDateIso,
          periodStart, periodEndExclusive: periodEnd, totals,
          isFirstInvoice: false,
          ...customerPdfExtras(profile),
          planName: svc.plan_name ?? null,
          serviceAddress: svc.service_address ?? null,
          paymentMethod: pmMethod,
          ...mandatePdfExtras(activeMandate, ddActive),
        });
        const buf = pdfBytes instanceof Uint8Array ? pdfBytes : new Uint8Array(pdfBytes as any);
        const pdfHash = await sha256Hex(buf);
        pdfStorageKey = `${svc.user_id}/${invoiceId}/${invoiceNumber}.pdf`;
        const { error: upErr } = await supabase.storage
          .from("invoice-pdfs")
          .upload(pdfStorageKey, buf, { contentType: "application/pdf", upsert: true });
        if (upErr) throw new Error(`pdf_upload_failed:${upErr.message}`);
        await supabase.from("invoices").update({
          pdf_storage_key: pdfStorageKey,
          pdf_hash: pdfHash,
          pdf_generated_at: new Date().toISOString(),
        }).eq("id", invoiceId);
      }

      // Payment method branch
      const payNowUrl: string | null = null;
      // OCCTA takes Direct Debit or bank transfer only (paymentOptions.ts).
      // Non-DD invoices carry bank-transfer details; no card payment link.
      if (pmMethod !== "direct_debit") {
        // nothing to create: the customer pays by bank transfer
      } else if (pmMethod === "direct_debit") {
        if (ddActive) {
          // A bill fully covered by referral credit has nothing to collect.
          if (totals.total_gross_minor > 0) {
            await supabase.from("invoices").update({
              status: "awaiting_dd_collection",
            }).eq("id", invoiceId);
            invoiceStatus = "awaiting_dd_collection";
          }
        } else if (!existingInv) {
          // Once per invoice — retries (e.g. after an email failure) must not
          // open a fresh task every day.
          await supabase.from("admin_tasks").insert({
            title: `DD not active for monthly invoice ${invoiceNumber}`,
            description: `Customer's Direct Debit mandate is not active. Monthly invoice ${invoiceNumber} has been generated but no collection has been attempted. Issue a Worldpay fallback link if appropriate.`,
            priority: "high",
            status: "open",
            created_by: svc.user_id,
            related_customer_id: svc.user_id,
          });
        }
      }

      if (invoiceStatus === "draft") {
        await supabase.from("invoices").update({ status: "ready_to_send" }).eq("id", invoiceId);
        invoiceStatus = "ready_to_send";
      }

      // Email once
      if (!alreadyEmailed) {
        let pdfSignedUrl: string | null = null;
        if (pdfStorageKey) {
          const { data: signed } = await supabase.storage
            .from("invoice-pdfs").createSignedUrl(pdfStorageKey, 60 * 60 * 24 * 14);
          pdfSignedUrl = signed?.signedUrl ?? null;
        }
        const emailLines = totals.lines.map((l) => ({
          description: l.period_label ? `${l.description} (${l.period_label})` : l.description,
          qty: 1,
          line_total: l.gross_minor / 100,
        }));
        const sendResp = await supabase.functions.invoke("send-email", {
          body: {
            type: "invoice_sent",
            to: recipientEmail,
            invoiceId,
            logToCommunications: true,
            userId: svc.user_id,
            data: {
              customer_name: customerName,
              account_number: accountNumber,
              invoice_number: invoiceNumber,
              invoice_id: invoiceId,
              issue_date: fmtDate(issueDate),
              due_date: fmtDate(dueDateIso),
              billing_period: fmtInclusivePeriod(periodStart, periodEnd),
              lines: emailLines,
              subtotal: totals.subtotal_net_minor / 100,
              vat_total: totals.vat_total_minor / 100,
              total,
              pay_now_url: payNowUrl ?? `${appOrigin}/pay-invoice?id=${invoiceId}`,
              invoice_pdf_url: pdfSignedUrl,
              dashboard_url: dashboardUrl,
              payment_method: pmMethod,
              dd_active: ddActive,
              vat_rate: totals.vat_rate,
              plan_name: svc.plan_name ?? null,
            },
          },
          headers: await internalEmailHeaders(`invoice-monthly:${invoiceId}`),
        });
        if (sendResp.error) {
          await supabase.from("invoices").update({
            email_error: await invokeErrorDetail(sendResp.error),
          }).eq("id", invoiceId);
          throw new Error("invoice_email_failed");
        }
        const emailMessageId = (sendResp.data as any)?.message_id ?? null;
        const nextStatus = invoiceStatus === "awaiting_dd_collection" ? "awaiting_dd_collection" : "sent";
        await supabase.from("invoices").update({
          status: nextStatus,
          email_sent_at: new Date().toISOString(),
          email_provider_message_id: emailMessageId,
          email_error: null,
        }).eq("id", invoiceId);

        await sendCustomerSms(supabase, {
          userId: svc.user_id,
          kind: "bill_ready",
          dedupeKey: `bill_ready:${invoiceId}`,
          message: billReadyText({ invoiceNumber, total, dueDate: dueDateIso, directDebit: nextStatus === "awaiting_dd_collection" }),
        });
      }

      // Advance cursor only after email accepted (or already emailed).
      await supabase.from("services").update({
        next_billing_date: periodEnd,
      }).eq("id", svc.id);

      // Keep billing_settings loosely in sync (informational only).
      await supabase.from("billing_settings").update({
        next_invoice_date: periodEnd,
        billing_day: anchor,
        billing_mode: "fixed_day",
        updated_at: new Date().toISOString(),
      }).eq("user_id", svc.user_id);

      results.push({ service_id: svc.id, invoice_id: invoiceId, total, period: `${periodStart}→${periodEnd}` });
    } catch (e) {
      results.push({ service_id: svc.id, error: String((e as Error)?.message ?? e) });
    }
  }

  return new Response(JSON.stringify({ processed: results.length, results }), {
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}));