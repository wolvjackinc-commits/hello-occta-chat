import { describe, expect, it } from "vitest";
import {
  buildPromoTerms,
  flexSetupCharge,
  introContractBroadbandTotal,
  introOfferOpen,
  parsePromoTerms,
  promoBillLines,
  promoScheduleText,
} from "../../../../supabase/functions/_shared/promoTerms";
// Same rule as billingHelpers.computeProRataMinor (that module imports a URL-only PDF library).
const computeProRataMinor = (m: number, days: number, cycle: number, isProRata: boolean) => (isProRata ? Math.round((m * days) / cycle) : m);

const fpOn = {
  introOffer: { enabled: true, monthlyInclVat: 10, fullMonths: 3, orderDeadline: "2027-03-31T23:59:59+01:00" },
  flexSetup: { enabled: true, amountInclVat: 29.99, creditOnBill: 13 },
};
const before = new Date("2027-01-10T12:00:00Z");
const after = new Date("2027-04-01T00:00:01+01:00");

describe("offers are off unless switched on", () => {
  it("returns no terms with an empty fair_pricing", () => {
    expect(buildPromoTerms({}, { plan_term: "price_lock_24", customer_type: "residential", monthly_broadband_incl_vat: 34.99, setup_incl_vat: 0, now: before })).toBeNull();
    expect(buildPromoTerms({}, { plan_term: "flex_30", customer_type: "residential", monthly_broadband_incl_vat: 36.99, setup_incl_vat: 29.99, now: before })).toBeNull();
    expect(flexSetupCharge({})).toBeNull();
    expect(introOfferOpen({}, before)).toBe(false);
  });
});

describe("24-month intro offer", () => {
  const p = buildPromoTerms(fpOn, { plan_term: "price_lock_24", customer_type: "residential", monthly_broadband_incl_vat: 34.99, setup_incl_vat: 0, now: before })!;

  it("applies to Price Lock 24 orders placed by 31 March 2027 only", () => {
    expect(p.intro_offer?.discount_per_month_incl_vat).toBe(24.99);
    expect(p.setup_credit).toBeNull();
    expect(buildPromoTerms(fpOn, { plan_term: "price_lock_24", customer_type: "residential", monthly_broadband_incl_vat: 34.99, setup_incl_vat: 0, now: after })).toBeNull();
    expect(buildPromoTerms(fpOn, { plan_term: "price_lock_24", customer_type: "business", monthly_broadband_incl_vat: 34.99, setup_incl_vat: 0, now: before })).toBeNull();
  });

  it("matches the advertised 24-month totals", () => {
    const totals = [34.99, 39.99, 50.99, 54.99].map((m) =>
      introContractBroadbandTotal(buildPromoTerms(fpOn, { plan_term: "price_lock_24", customer_type: "residential", monthly_broadband_incl_vat: m, setup_incl_vat: 0, now: before })!.intro_offer!));
    expect(totals).toEqual([764.79, 869.79, 1100.79, 1184.79]);
  });

  it("charges £10 on the part-month and the first 3 monthly bills, then the normal price", () => {
    const prorate = (m: number) => computeProRataMinor(m, 15, 31, true);
    const first = promoBillLines({ promo: p, billKind: "first_part_month", priorMonthlyBills: 0, prorate });
    expect(first[0].amount_minor).toBe(-Math.round((2499 * 15) / 31));
    for (const n of [0, 1, 2]) {
      const l = promoBillLines({ promo: p, billKind: "monthly", priorMonthlyBills: n });
      const total = [3499, ...l.map((x) => x.amount_minor)].reduce((a, b) => a + b, 0);
      expect(total).toBe(1000);
    }
    expect(promoBillLines({ promo: p, billKind: "monthly", priorMonthlyBills: 3 })).toEqual([]);
  });

  it("explains the offer and total in the contract wording", () => {
    const text = promoScheduleText(p);
    expect(text).toContain("£10.00 a month");
    expect(text).toContain("£34.99 a month");
    expect(text).toContain("£764.79");
  });
});

describe("no-contract set-up credit", () => {
  const p = buildPromoTerms(fpOn, { plan_term: "flex_30", customer_type: "residential", monthly_broadband_incl_vat: 36.99, setup_incl_vat: 29.99, now: before })!;

  it("charges £29.99 set-up and credits it on the 13th monthly bill only", () => {
    expect(flexSetupCharge(fpOn)).toBe(29.99);
    expect(p.intro_offer).toBeNull();
    for (let n = 0; n < 20; n++) {
      const l = promoBillLines({ promo: p, billKind: "monthly", priorMonthlyBills: n });
      expect(l.length).toBe(n === 12 ? 1 : 0);
    }
    expect(promoBillLines({ promo: p, billKind: "monthly", priorMonthlyBills: 12 })[0].amount_minor).toBe(-2999);
    expect(promoBillLines({ promo: p, billKind: "first_part_month", priorMonthlyBills: 0 })).toEqual([]);
  });

  it("survives a jsonb round trip and rejects junk", () => {
    expect(parsePromoTerms(JSON.parse(JSON.stringify(p)))).toEqual(p);
    expect(parsePromoTerms(null)).toBeNull();
    expect(parsePromoTerms({ intro_offer: { code: "X" } })).toBeNull();
  });
});

describe("resolver: Flex 30 set-up from flexSetup", () => {
  it("charges the flat set-up only when switched on, and the first-50 waiver still makes it free", async () => {
    const { resolveBuildPlanPrice } = await import("../../../../supabase/functions/_shared/buildPlanResolver");
    const { FAIR_PRICING_DEFAULTS } = await import("../fairPricing");
    const cand = {
      id: "c1", product_name: "Giacom FTTP 80/20", network: "CityFibre", technology: "FTTP",
      download_speed_mbps: 80, upload_speed_mbps: 20, min_term_months: 1, supplier_monthly_net: 18,
      supplier_router_net: 72, care_level_uplift_net: 0, connection_fee_net: 0, migration_fee_net: 0,
      router_required: false, router_compatible: "yes", etf_applies: false, disconnect_fee_in_12m_net: 75,
      disconnect_fee_after_12m_net: 25, bucket_hint: "essential", quote_only: false, active: true,
      service_type: "broadband", tags: [],
    } as any;
    const input = (plan_term: "flex_30" | "price_lock_24") => ({
      speed_bucket: "essential", plan_term, router_option: "own", router_payment_type: "none",
      setup_option: "remote", addons: [], customer_type: "residential", max_download: 1000, primary_technology: "FTTP",
    }) as any;
    const fp = (extra: Record<string, unknown>) => ({ ...FAIR_PRICING_DEFAULTS, fallback: "auto_bump", ...extra });
    const off = resolveBuildPlanPrice(input("flex_30"), fp({}), [cand]) as any;
    const on = resolveBuildPlanPrice(input("flex_30"), fp({ flexSetup: { enabled: true, amountInclVat: 29.99, creditOnBill: 13 } }), [cand]) as any;
    const waived = resolveBuildPlanPrice(input("flex_30"), fp({ flexSetup: { enabled: true, amountInclVat: 29.99, creditOnBill: 13 }, setup: { ...(FAIR_PRICING_DEFAULTS as any).setup, activationWaived: true } }), [cand]) as any;
    const lock = resolveBuildPlanPrice(input("price_lock_24"), fp({ flexSetup: { enabled: true, amountInclVat: 29.99, creditOnBill: 13 } }), [{ ...cand, min_term_months: 24 }]) as any;
    expect(lock.quote_only).toBe(false);
    expect(on.setup.oneOff).toBe(29.99);
    expect(on.setup.label).toContain("bill 13");
    expect(waived.setup.oneOff).toBe(0);
    expect(waived.setup.wasOneOff).toBe(29.99);
    expect(waived.setup.label).toBe("Set-up");
    expect(off.setup.label).not.toContain("bill 13");
    expect(lock.setup.label).not.toContain("bill 13");
    expect(on.monthly_total_incl_vat).toBe(off.monthly_total_incl_vat);
    // A supplier connection fee does not change the flat set-up the customer sees.
    const withFee = resolveBuildPlanPrice(input("flex_30"), fp({ flexSetup: { enabled: true, amountInclVat: 29.99, creditOnBill: 13 } }), [{ ...cand, connection_fee_net: 70 }]) as any;
    expect(withFee.setup.oneOff).toBe(29.99);
  });
});
