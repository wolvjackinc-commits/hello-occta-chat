-- OCCTA V2 intro offer and set-up credit.
-- The terms are fixed on the quote when the contract is prepared, copied onto
-- the Contract Summary the customer accepts, and read by first and recurring
-- billing. NULL means no offer. Both offers stay off until switched on in
-- platform_settings.fair_pricing (introOffer.enabled, flexSetup.enabled).
ALTER TABLE public.quotes
  ADD COLUMN IF NOT EXISTS promo_terms jsonb;
ALTER TABLE public.contract_summaries
  ADD COLUMN IF NOT EXISTS promo_terms jsonb;

COMMENT ON COLUMN public.quotes.promo_terms IS
  'V2 promotional terms (intro offer / set-up credit) fixed when the contract was prepared. See supabase/functions/_shared/promoTerms.ts.';
COMMENT ON COLUMN public.contract_summaries.promo_terms IS
  'V2 promotional terms the customer accepted. Billing applies them; never rewritten after acceptance.';

-- Offer settings, both disabled. Switched on later by an owner-approved settings update.
UPDATE public.platform_settings
SET fair_pricing = fair_pricing
  || jsonb_build_object(
       'introOffer', COALESCE(fair_pricing->'introOffer', '{"enabled":false,"monthlyInclVat":10,"fullMonths":3,"orderDeadline":"2027-03-31T23:59:59+01:00"}'::jsonb),
       'flexSetup',  COALESCE(fair_pricing->'flexSetup',  '{"enabled":false,"amountInclVat":29.99,"creditOnBill":13}'::jsonb)
     )
WHERE singleton = true;
