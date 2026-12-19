/**
 * OCCTA V2 promotional terms: the 24-month intro offer and the no-contract
 * set-up credit. One pure module used by the pricing resolver, contract
 * preparation, the Contract Summary, and first and recurring billing, so every
 * place agrees on the same numbers.
 *
 * Both offers are off unless switched on in platform_settings.fair_pricing:
 *   introOffer: { enabled, monthlyInclVat, fullMonths, orderDeadline }
 *   flexSetup:  { enabled, amountInclVat, creditOnBill }
 *
 * Intro offer (Price Lock 24 only): the broadband part of the monthly price is
 * charged at `monthlyInclVat` for any first part-month and for the first
 * `fullMonths` monthly bills. Add-ons and router rental are charged as normal.
 *
 * Set-up credit (Flex 30 only): the set-up charged on the first bill is
 * credited back in full on the monthly bill numbered `creditOnBill`, counting
 * full monthly bills only (the first part-month bill is not counted).
 */

// Same shape as RawLine in billingHelpers.ts. Declared here so the browser
// bundle and the type check never pull in billingHelpers' Deno/esm.sh imports.
export interface RawLine {
  description: string;
  amount_minor: number;
  period_label?: string | null;
}

export const INTRO_OFFER_CODE = "INTRO10";
export const SETUP_CREDIT_CODE = "SETUP_BACK_13";

export type IntroOfferTerms = {
  code: typeof INTRO_OFFER_CODE;
  intro_monthly_incl_vat: number;
  full_months: number;
  normal_broadband_monthly_incl_vat: number;
  discount_per_month_incl_vat: number;
  applies_to_first_part_month: true;
  order_deadline: string;
  summary: string;
};

export type SetupCreditTerms = {
  code: typeof SETUP_CREDIT_CODE;
  amount_incl_vat: number;
  credit_on_bill: number;
  summary: string;
};

export type PromoTerms = {
  version: "promo-terms-2026-12-v1";
  intro_offer: IntroOfferTerms | null;
  setup_credit: SetupCreditTerms | null;
};

const round2 = (n: number) => Math.round(Number(n) * 100) / 100;
const gbp = (n: number) => `£${round2(n).toFixed(2)}`;

export function readIntroOfferSettings(fpRaw: any) {
  const s = fpRaw?.introOffer ?? {};
  return {
    enabled: s.enabled === true,
    monthlyInclVat: round2(Number(s.monthlyInclVat ?? 10)),
    fullMonths: Math.max(0, Math.floor(Number(s.fullMonths ?? 3))),
    orderDeadline: String(s.orderDeadline ?? "2027-03-31T23:59:59+01:00"),
  };
}

export function readFlexSetupSettings(fpRaw: any) {
  const s = fpRaw?.flexSetup ?? {};
  return {
    enabled: s.enabled === true,
    amountInclVat: round2(Number(s.amountInclVat ?? 29.99)),
    creditOnBill: Math.max(1, Math.floor(Number(s.creditOnBill ?? 13))),
  };
}

/** True when an order created at `now` can still get the intro offer. */
export function introOfferOpen(fpRaw: any, now: Date = new Date()): boolean {
  const s = readIntroOfferSettings(fpRaw);
  if (!s.enabled || s.fullMonths <= 0) return false;
  const deadline = new Date(s.orderDeadline).getTime();
  return Number.isFinite(deadline) && now.getTime() <= deadline;
}

/** The set-up charge a Flex 30 order pays when the set-up offer is on, else null. */
export function flexSetupCharge(fpRaw: any): number | null {
  const s = readFlexSetupSettings(fpRaw);
  return s.enabled ? s.amountInclVat : null;
}

/**
 * Builds the promotional terms for one order. Returns null when no offer
 * applies, so callers can store null and every reader treats it as "none".
 */
export function buildPromoTerms(
  fpRaw: any,
  input: {
    plan_term: string | null | undefined;
    customer_type: string | null | undefined;
    monthly_broadband_incl_vat: number;
    setup_incl_vat: number;
    now?: Date;
  },
): PromoTerms | null {
  if (input.customer_type === "business") return null;
  let intro: IntroOfferTerms | null = null;
  let setup: SetupCreditTerms | null = null;

  if (input.plan_term === "price_lock_24" && introOfferOpen(fpRaw, input.now ?? new Date())) {
    const s = readIntroOfferSettings(fpRaw);
    const normal = round2(input.monthly_broadband_incl_vat);
    const discount = round2(normal - s.monthlyInclVat);
    if (normal > 0 && discount > 0) {
      intro = {
        code: INTRO_OFFER_CODE,
        intro_monthly_incl_vat: s.monthlyInclVat,
        full_months: s.fullMonths,
        normal_broadband_monthly_incl_vat: normal,
        discount_per_month_incl_vat: discount,
        applies_to_first_part_month: true,
        order_deadline: s.orderDeadline,
        summary:
          `Intro offer: your broadband is ${gbp(s.monthlyInclVat)} a month for any part-month at the start ` +
          `and your first ${s.fullMonths} monthly bills, then ${gbp(normal)} a month for the rest of the 24 months. ` +
          `Add-ons and router rental are charged at their normal prices.`,
      };
    }
  }

  if (input.plan_term === "flex_30") {
    const s = readFlexSetupSettings(fpRaw);
    const amount = round2(input.setup_incl_vat);
    if (s.enabled && amount > 0) {
      setup = {
        code: SETUP_CREDIT_CODE,
        amount_incl_vat: amount,
        credit_on_bill: s.creditOnBill,
        summary:
          `Set-up credit: the ${gbp(amount)} set-up is credited back in full on your ${ordinal(s.creditOnBill)} monthly bill ` +
          `(not counting any first part-month bill), if your service is still active then.`,
      };
    }
  }

  if (!intro && !setup) return null;
  return { version: "promo-terms-2026-12-v1", intro_offer: intro, setup_credit: setup };
}

/** Defensive read of promo terms stored as jsonb on a quote or Contract Summary. */
export function parsePromoTerms(raw: unknown): PromoTerms | null {
  if (!raw || typeof raw !== "object") return null;
  const p = raw as any;
  const intro = p.intro_offer && p.intro_offer.code === INTRO_OFFER_CODE
    && Number(p.intro_offer.discount_per_month_incl_vat) > 0
    && Number(p.intro_offer.full_months) > 0
    ? p.intro_offer as IntroOfferTerms : null;
  const setup = p.setup_credit && p.setup_credit.code === SETUP_CREDIT_CODE
    && Number(p.setup_credit.amount_incl_vat) > 0
    && Number(p.setup_credit.credit_on_bill) >= 1
    ? p.setup_credit as SetupCreditTerms : null;
  if (!intro && !setup) return null;
  return { version: "promo-terms-2026-12-v1", intro_offer: intro, setup_credit: setup };
}

/** Total paid over the 24 months for the broadband part, intro included. */
export function introContractBroadbandTotal(intro: IntroOfferTerms, termMonths = 24): number {
  const full = Math.min(intro.full_months, termMonths);
  return round2(intro.intro_monthly_incl_vat * full + intro.normal_broadband_monthly_incl_vat * (termMonths - full));
}

/** Extra wording for the Contract Summary payment schedule. */
export function promoScheduleText(p: PromoTerms | null): string {
  if (!p) return "";
  const parts: string[] = [];
  if (p.intro_offer) {
    parts.push(
      `${p.intro_offer.summary} Broadband total over 24 months: ${gbp(introContractBroadbandTotal(p.intro_offer))}.`,
    );
  }
  if (p.setup_credit) parts.push(p.setup_credit.summary);
  return parts.join(" ");
}

/**
 * Credit lines for one bill (negative amounts, VAT treated the same way as the
 * charge they reduce). `priorMonthlyBills` is the number of full monthly bills
 * already issued for the service (not cancelled or void), excluding this one
 * and excluding any first part-month bill.
 */
export function promoBillLines(opts: {
  promo: PromoTerms | null;
  billKind: "first_part_month" | "monthly";
  priorMonthlyBills: number;
  prorate?: (monthlyMinor: number) => number;
  periodLabel?: string;
}): RawLine[] {
  const p = opts.promo;
  if (!p) return [];
  const lines: RawLine[] = [];
  const intro = p.intro_offer;
  if (intro) {
    const monthlyDiscountMinor = Math.round(Number(intro.discount_per_month_incl_vat) * 100);
    if (opts.billKind === "first_part_month") {
      const d = opts.prorate ? opts.prorate(monthlyDiscountMinor) : monthlyDiscountMinor;
      if (d > 0) lines.push({ description: `Intro offer: broadband at £${Number(intro.intro_monthly_incl_vat).toFixed(2)} a month (part-month)`, amount_minor: -d, period_label: opts.periodLabel ?? null });
    } else if (opts.priorMonthlyBills < Number(intro.full_months)) {
      lines.push({
        description: `Intro offer: broadband at £${Number(intro.intro_monthly_incl_vat).toFixed(2)} a month (bill ${opts.priorMonthlyBills + 1} of ${intro.full_months})`,
        amount_minor: -monthlyDiscountMinor,
        period_label: opts.periodLabel ?? null,
      });
    }
  }
  const setup = p.setup_credit;
  if (setup && opts.billKind === "monthly" && opts.priorMonthlyBills + 1 === Number(setup.credit_on_bill)) {
    lines.push({
      description: `Set-up credit: £${Number(setup.amount_incl_vat).toFixed(2)} set-up paid back (bill ${setup.credit_on_bill})`,
      amount_minor: -Math.round(Number(setup.amount_incl_vat) * 100),
      period_label: "One-off credit",
    });
  }
  return lines;
}

function ordinal(n: number): string {
  const s = ["th", "st", "nd", "rd"], v = n % 100;
  return `${n}${s[(v - 20) % 10] || s[v] || s[0]}`;
}
