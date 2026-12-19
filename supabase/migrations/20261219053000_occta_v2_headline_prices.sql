-- OCCTA V2 headline broadband prices (approved by Saurabh Pandey, 19 Dec 2026).
-- Residential prices incl. VAT. No-contract (flex_30) is the main product.
--   Essential   price_lock_24 34.99   flex_30 36.99
--   Superfast   price_lock_24 39.99   flex_30 40.99 (resolver lands at 41.99 on current Giacom costs)
--   Ultrafast   price_lock_24 50.99   flex_30 51.99
--   Gigabit     price_lock_24 54.99   flex_30 55.99
-- Margin floors are lowered so the resolver accepts thinner margins (growth over profit),
-- while every band still clears supplier cost plus the support, payment-failure and term-risk buffers.
-- Only future quotes change. Accepted Contract Summaries and existing customers keep their prices.
UPDATE public.platform_settings
SET fair_pricing = jsonb_set(
  jsonb_set(
    fair_pricing,
    '{headline}',
    '{"essential":{"lock24":34.99,"flex30":36.99},"superfast":{"lock24":39.99,"flex30":40.99},"ultrafast":{"lock24":50.99,"flex30":51.99},"gigabit":{"lock24":54.99,"flex30":55.99}}'::jsonb
  ),
  '{floors}',
  '{"essentialFlex":3.5,"essentialLockByo":1.5,"superfast":0,"ultrafast":3.5,"gigabit":2.5}'::jsonb
)
WHERE singleton = true;
