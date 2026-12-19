import { useEffect, useState } from "react";
import { loadJourneyCatalogue } from "@/lib/journey2/route";
import { CHARGED_PRICES } from "./chargedPrices";
import { FAIR_PRICING_DEFAULTS, type SpeedBucket } from "./fairPricing";

export type HomeOffers = {
  /** Monthly broadband prices incl. VAT per public band. */
  prices: Record<SpeedBucket, { lock24: number; flex30: number }>;
  /** 24-month intro offer, only when the live catalogue says it is open. */
  intro: { monthly: number; bills: number } | null;
  /** No-contract set-up the customer pays today (0 while waived). */
  flexSetup: number;
  /** Normal set-up while a waiver makes it free. */
  flexSetupWas: number | null;
  /** Monthly bill that pays the set-up back, when the credit applies. */
  setupCreditBill: number | null;
  /** Cheapest monthly router rental, or null if none is offered. */
  routerMonthly: number | null;
  /** True once the live catalogue has loaded. */
  live: boolean;
};

const BUCKETS: SpeedBucket[] = ["essential", "superfast", "ultrafast", "gigabit"];

/**
 * Prices and offers for the home page, from the same public catalogue the
 * order journey charges from. Until it loads (and for crawlers) it shows
 * CHARGED_PRICES and no offers, so the page never advertises an offer that
 * is switched off.
 */
export const HOME_OFFERS_FALLBACK: HomeOffers = {
  prices: Object.fromEntries(BUCKETS.map((b) => [b, { ...CHARGED_PRICES[b] }])) as HomeOffers["prices"],
  intro: null,
  flexSetup: 0,
  flexSetupWas: null,
  setupCreditBill: null,
  routerMonthly: Number(FAIR_PRICING_DEFAULTS.router.standardMonthly) || null,
  live: false,
};

export function useHomeOffers(): HomeOffers {
  const [offers, setOffers] = useState<HomeOffers>(HOME_OFFERS_FALLBACK);

  useEffect(() => {
    let cancelled = false;
    loadJourneyCatalogue()
      .then((res) => {
        if (cancelled || !res?.ok || !res.catalogue) return;
        const cat = res.catalogue;
        const prices = { ...HOME_OFFERS_FALLBACK.prices };
        let intro: HomeOffers["intro"] = null;
        let flexSetup = 0;
        let flexSetupWas: number | null = null;
        let setupCreditBill: number | null = null;
        for (const plan of cat.plans) {
          const lock = plan.terms.price_lock_24;
          const flex = plan.terms.flex_30;
          if (!BUCKETS.includes(plan.speed_bucket)) continue;
          prices[plan.speed_bucket] = {
            lock24: lock?.monthly_incl_vat ?? prices[plan.speed_bucket].lock24,
            flex30: flex?.monthly_incl_vat ?? prices[plan.speed_bucket].flex30,
          };
          if (lock?.intro_offer && !intro) {
            intro = { monthly: lock.intro_offer.broadband_monthly_incl_vat, bills: lock.intro_offer.full_months };
          }
          if (flex && plan.speed_bucket === "essential") {
            flexSetup = Number(flex.setup_one_off ?? 0);
            flexSetupWas = flex.setup_was_one_off ?? null;
            setupCreditBill = flexSetup > 0 && flex.setup_credit_on_bill != null ? flex.setup_credit_on_bill : null;
          }
        }
        const rentals = cat.routers.filter((r) => r.payment_type === "monthly" && r.monthly > 0).map((r) => r.monthly);
        setOffers({
          prices,
          intro,
          flexSetup,
          flexSetupWas,
          setupCreditBill,
          routerMonthly: rentals.length ? Math.min(...rentals) : null,
          live: true,
        });
      })
      .catch(() => {
        // Keep the fallback.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return offers;
}
