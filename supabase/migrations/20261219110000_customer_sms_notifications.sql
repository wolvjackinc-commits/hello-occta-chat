-- Service text messages to customers (line live, engineer visit, bill due,
-- payment problems). Sender: supabase/functions/_shared/customerSms.ts.
-- Idempotent: safe to run more than once.

ALTER TABLE public.platform_settings
  ADD COLUMN IF NOT EXISTS sms_notifications_enabled boolean NOT NULL DEFAULT false;

CREATE TABLE IF NOT EXISTS public.customer_sms_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NULL,
  kind text NOT NULL,
  dedupe_key text NOT NULL,
  to_masked text NOT NULL,
  body text NOT NULL,
  status text NOT NULL DEFAULT 'sending' CHECK (status IN ('sending', 'sent', 'failed')),
  provider_message_id text NULL,
  error text NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  sent_at timestamptz NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS customer_sms_log_dedupe_key_uidx ON public.customer_sms_log (dedupe_key);
CREATE INDEX IF NOT EXISTS customer_sms_log_user_idx ON public.customer_sms_log (user_id, created_at DESC);

ALTER TABLE public.customer_sms_log ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.customer_sms_log FROM anon;
GRANT SELECT ON public.customer_sms_log TO authenticated;

DROP POLICY IF EXISTS customer_sms_log_staff_select ON public.customer_sms_log;
CREATE POLICY customer_sms_log_staff_select ON public.customer_sms_log
  FOR SELECT TO authenticated USING (public.is_staff(auth.uid()));

DROP POLICY IF EXISTS customer_sms_log_own_select ON public.customer_sms_log;
CREATE POLICY customer_sms_log_own_select ON public.customer_sms_log
  FOR SELECT TO authenticated USING (user_id = auth.uid());

COMMENT ON TABLE public.customer_sms_log IS 'Every service SMS attempt to a customer (masked number). One row per dedupe_key, so nothing is texted twice.';
