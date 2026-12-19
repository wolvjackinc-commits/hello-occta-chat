// Staff: send a custom service text to one customer (from Admin → Customer →
// Communications → Send text). Same sender, log and rules as every service
// text (_shared/customerSms.ts): deleted customers are never texted, the
// number comes from the customer's profile, and the text is logged.
import { corsHeaders, jsonResponse, getServiceClient, requireStaff } from "../_shared/quoteHelpers.ts";
import { sendCustomerSms } from "../_shared/customerSms.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return jsonResponse({ error: "method_not_allowed" }, 405);
  const auth = await requireStaff(req, ["super_admin", "admin", "sales_agent"]);
  if ("error" in auth) return jsonResponse({ error: auth.error }, auth.status);

  const body = (await req.json().catch(() => ({}))) as { user_id?: string; message?: string };
  const userId = String(body.user_id ?? "");
  const text = String(body.message ?? "").trim();
  if (!/^[0-9a-f-]{36}$/i.test(userId)) return jsonResponse({ error: "user_id required" }, 400);
  if (text.length < 2) return jsonResponse({ error: "message required" }, 400);
  if (text.length > 300) return jsonResponse({ error: "message too long (300 characters max)" }, 400);

  const supabase = getServiceClient();
  const message = text.toUpperCase().startsWith("OCCTA") ? text : `OCCTA: ${text}`;
  const result = await sendCustomerSms(supabase, {
    userId,
    kind: "custom",
    dedupeKey: `custom:${userId}:${crypto.randomUUID()}`,
    message,
  });
  try {
    await supabase.rpc("log_event", {
      _actor_type: "admin",
      _event_type: "customer_sms_custom",
      _title: "Custom text sent to customer",
      _details: { user_id: userId, by: auth.userId, sent: result.sent, skipped: result.skipped ?? null },
      _old_value: null,
      _new_value: null,
    });
  } catch (_e) { /* audit is best effort */ }
  return jsonResponse(result, result.sent ? 200 : 400);
});
