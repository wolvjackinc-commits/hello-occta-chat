// Staff-only: send one test text through The SMS Works to check customer SMS
// is working. Uses the same sender as every service text (_shared/customerSms.ts),
// so it only sends when platform_settings.sms_notifications_enabled is true.
import { corsHeaders, jsonResponse, getServiceClient, requireStaff } from "../_shared/quoteHelpers.ts";
import { sendCustomerSms } from "../_shared/customerSms.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return jsonResponse({ error: "method_not_allowed" }, 405);
  const auth = await requireStaff(req, ["super_admin", "admin"]);
  if ("error" in auth) return jsonResponse({ error: auth.error }, auth.status);

  const body = await req.json().catch(() => ({}));
  const phone = String((body as any)?.phone ?? "");
  const supabase = getServiceClient();
  const result = await sendCustomerSms(supabase, {
    userId: null,
    phone,
    kind: "order_received",
    dedupeKey: `admin_test:${phone.slice(-4)}:${Date.now()}`,
    message: "OCCTA: This is a test text. Customer SMS updates are switched on.",
  });
  return jsonResponse(result, result.sent ? 200 : 400);
});
