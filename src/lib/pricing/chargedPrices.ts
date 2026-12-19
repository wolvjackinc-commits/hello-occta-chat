import type { SpeedBucket } from "./fairPricing";

/**
 * The broadband prices customers are actually charged (residential, incl. VAT),
 * as served by the live order catalogue (journey2-catalogue; OCCTA V2 headline
 * prices from 19 Dec 2026, migration 20261219053000_occta_v2_headline_prices.sql) and written into the Contract Summary they sign.
 *
 * Every price the website advertises for a speed band must come from here (or
 * from the live catalogue, see useChargedBandPrices). The FAIR_PRICING_DEFAULTS
 * headline in fairPricing.ts are the resolver's starting prices, which the
 * margin check auto-bumps against Giacom V4 supplier costs — advertising those
 * showed £39.99 on the homepage for an order that then cost £43.99.
 *
 * If the catalogue changes, update these to match; the plan cards also prefer
 * the live catalogue whenever it has loaded.
 */
export const CHARGED_PRICES_VERSION = "occta_v2_2026_12_19";

export const CHARGED_PRICES: Record<SpeedBucket, { lock24: number; flex30: number }> = {
  essential: { lock24: 34.99, flex30: 36.99 },
  superfast: { lock24: 39.99, flex30: 41.99 },
  ultrafast: { lock24: 50.99, flex30: 51.99 },
  gigabit: { lock24: 54.99, flex30: 55.99 },
};
