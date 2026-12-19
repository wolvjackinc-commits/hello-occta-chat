// Service text messages to customers (line live, engineer visit, bill due,
// payment problems). Sent through The SMS Works, the same account that sends
// the contract OTPs (SMS_WORKS_JWT).
//
// Rules:
//  - Service messages only, never marketing.
//  - Never to a deleted customer (profiles.deleted_at, see _shared/deletedCustomer.ts).
//  - Each message has a dedupe key, so retries and re-runs never text twice.
//  - Every attempt is logged in public.customer_sms_log (masked number only).
//  - Off until platform_settings.sms_notifications_enabled is true.
//  - Never throws: a failed text must not stop the email or the job.

import { maskMobile, normaliseUkMobile } from "./otpPhone.ts";
import { smsWorksJwt, OTP_SENDER } from "./contractOtp.ts";

export const SMS_SEND_URL = "https://api.thesmsworks.co.uk/v1/message/send";

export type CustomerSmsKind =
  | "line_live"
  | "engineer_visit"
  | "bill_ready"
  | "payment_due"
  | "payment_failed"
  | "order_received"
  | "custom";

export type CustomerSmsResult = { sent: boolean; skipped?: string; error?: string };

/** GSM-friendly: plain quotes, no emoji. Keeps a message to two SMS parts at most. */
export function cleanSmsText(text: string): string {
  return text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 306);
}

export function smsMoney(n: number | string | null | undefined): string {
  const v = Number(n ?? 0);
  return `£${(Number.isFinite(v) ? v : 0).toFixed(2)}`;
}

export function smsDate(d: string | Date | null | undefined): string {
  if (!d) return "";
  const date = typeof d === "string" ? new Date(d.length === 10 ? `${d}T12:00:00Z` : d) : d;
  return date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "Europe/London" });
}

async function smsEnabled(supabase: any): Promise<boolean> {
  const { data } = await supabase
    .from("platform_settings")
    .select("sms_notifications_enabled")
    .eq("singleton", true)
    .maybeSingle();
  return data?.sms_notifications_enabled === true;
}

/**
 * Send one service text to a customer. Looks up the mobile number on the
 * profile unless `phone` is given.
 */
export async function sendCustomerSms(
  supabase: any,
  opts: { userId: string | null | undefined; kind: CustomerSmsKind; message: string; dedupeKey: string; phone?: string | null },
): Promise<CustomerSmsResult> {
  try {
    if (!opts.userId && !opts.phone) return { sent: false, skipped: "no_recipient" };
    if (!(await smsEnabled(supabase))) return { sent: false, skipped: "disabled" };

    let raw = opts.phone ?? null;
    if (opts.userId) {
      const { data: prof } = await supabase
        .from("profiles")
        .select("phone, deleted_at")
        .eq("id", opts.userId)
        .maybeSingle();
      if (prof?.deleted_at) return { sent: false, skipped: "customer_deleted" };
      raw = raw ?? prof?.phone ?? null;
    }
    const mobile = normaliseUkMobile(raw);
    if (!mobile) return { sent: false, skipped: "no_mobile" };

    const content = cleanSmsText(opts.message);
    // Claim the dedupe key first; a duplicate insert means it was already sent or is in flight.
    const { data: row, error: claimErr } = await supabase
      .from("customer_sms_log")
      .insert({
        user_id: opts.userId ?? null,
        kind: opts.kind,
        dedupe_key: opts.dedupeKey,
        to_masked: maskMobile(mobile),
        body: content,
        status: "sending",
      })
      .select("id")
      .single();
    if (claimErr) {
      if (String(claimErr.code) === "23505") return { sent: false, skipped: "duplicate" };
      return { sent: false, error: `log_failed:${claimErr.message}` };
    }

    const jwt = smsWorksJwt();
    if (!jwt) {
      await supabase.from("customer_sms_log").update({ status: "failed", error: "SMS_WORKS_JWT missing" }).eq("id", row.id);
      return { sent: false, error: "no_provider_key" };
    }

    const res = await fetch(SMS_SEND_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: jwt },
      body: JSON.stringify({ sender: OTP_SENDER, destination: mobile, content }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = `http_${res.status}:${JSON.stringify(body).slice(0, 300)}`;
      await supabase.from("customer_sms_log").update({ status: "failed", error: err }).eq("id", row.id);
      return { sent: false, error: err };
    }
    await supabase
      .from("customer_sms_log")
      .update({ status: "sent", provider_message_id: (body as any)?.messageid ?? (body as any)?.messageId ?? null, sent_at: new Date().toISOString() })
      .eq("id", row.id);
    return { sent: true };
  } catch (e) {
    console.error("sendCustomerSms failed", e);
    return { sent: false, error: e instanceof Error ? e.message : String(e) };
  }
}

/** "Your bill is ready" text, worded for Direct Debit or bank transfer. */
export function billReadyText(o: { invoiceNumber: string | null; total: number; dueDate: string | null; directDebit: boolean }): string {
  const amount = smsMoney(o.total);
  const when = o.dueDate ? smsDate(o.dueDate) : "the due date";
  return o.directDebit
    ? `OCCTA: Your bill ${o.invoiceNumber ?? ""} is ready: ${amount}. We'll collect it by Direct Debit on or just after ${when}. See it at occta.co.uk/dashboard`
    : `OCCTA: Your bill ${o.invoiceNumber ?? ""} is ready: ${amount}, due ${when}. Pay by bank transfer, details at occta.co.uk/dashboard. Questions? 0800 260 6626`;
}
