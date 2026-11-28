import { firstBillingPeriod, nextAnchorBillingDate } from "../../../supabase/functions/_shared/billingCycle.ts";
import { oneOffTotal } from "./conversion";
import type { PriceSnapshot } from "./client";

/**
 * Customer-facing estimate of the first (pro-rata) bill, shown during checkout.
 *
 * Mirrors exactly what happens once the service is live:
 *   - confirm_service_live_tx sets period_end = next anchor date after (live date + 1);
 *   - process-first-billing measures the period with firstBillingPeriod() and
 *     prorates the accepted monthly price with computeProRataMinor()
 *     (Math.round(monthly_minor × billable_days / full_cycle_days));
 *   - one-off charges (setup, router purchase) are added to that first invoice.
 *
 * It is an estimate only because the live date is confirmed during
 * provisioning. Nothing here is charged; the invoice is the source of truth.
 */
export type FirstBillEstimate = {
  liveDate: string;
  /** Exclusive end of the first period — the first regular billing date. */
  nextBillDate: string;
  /** Inclusive last day covered by the first bill. */
  periodLastDay: string;
  billableDays: number;
  fullCycleDays: number;
  isProRata: boolean;
  monthly: number;
  proRata: number;
  oneOff: number;
  total: number;
};

const DAY_MS = 86_400_000;

function shiftDays(iso: string, days: number): string {
  return new Date(Date.parse(iso + "T00:00:00Z") + days * DAY_MS).toISOString().slice(0, 10);
}

/** Same rounding as computeProRataMinor in supabase/functions/_shared/billingHelpers.ts. */
export function proRataMinor(monthlyMinor: number, billableDays: number, fullCycleDays: number, isProRata: boolean): number {
  if (!monthlyMinor || monthlyMinor <= 0) return 0;
  if (!isProRata) return monthlyMinor;
  if (!fullCycleDays || fullCycleDays <= 0) return monthlyMinor;
  return Math.round((monthlyMinor * (billableDays || 0)) / fullCycleDays);
}

export function estimateFirstBill(params: {
  monthlyInclVat: number;
  oneOffInclVat: number;
  liveDate: string;
  anchorDay: number;
}): FirstBillEstimate | null {
  const { liveDate } = params;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(liveDate) || !Number.isFinite(Date.parse(liveDate + "T00:00:00Z"))) return null;
  const anchorDay = Math.min(Math.max(Math.trunc(params.anchorDay || 1), 1), 31);
  const monthlyMinor = Math.round((params.monthlyInclVat || 0) * 100);
  const oneOffMinor = Math.max(0, Math.round((params.oneOffInclVat || 0) * 100));
  if (monthlyMinor <= 0) return null;

  const nextBillDate = nextAnchorBillingDate(shiftDays(liveDate, 1), anchorDay);
  const period = firstBillingPeriod(liveDate, nextBillDate, anchorDay);
  const proRata = proRataMinor(monthlyMinor, period.billable_days, period.full_cycle_days, period.is_pro_rata);

  return {
    liveDate,
    nextBillDate,
    periodLastDay: shiftDays(nextBillDate, -1),
    billableDays: period.billable_days,
    fullCycleDays: period.full_cycle_days,
    isProRata: period.is_pro_rata,
    monthly: monthlyMinor / 100,
    proRata: proRata / 100,
    oneOff: oneOffMinor / 100,
    total: (proRata + oneOffMinor) / 100,
  };
}

/** The estimate for a saved Journey 2 price snapshot, or null when it can't be priced exactly. */
export function firstBillFromSnapshot(
  snapshot: PriceSnapshot | null | undefined,
  liveDate: string | null | undefined,
  anchorDay: number | null | undefined,
): FirstBillEstimate | null {
  if (!snapshot || !liveDate) return null;
  return estimateFirstBill({
    monthlyInclVat: snapshot.monthly_total_incl_vat,
    oneOffInclVat: oneOffTotal(snapshot),
    liveDate,
    anchorDay: anchorDay ?? 1,
  });
}

export function prettyShortDate(iso: string): string {
  try {
    return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
      day: "numeric", month: "long", timeZone: "UTC",
    });
  } catch {
    return iso;
  }
}

export function ordinalDay(day: number): string {
  const d = Math.trunc(day);
  const tens = d % 100;
  if (tens >= 11 && tens <= 13) return `${d}th`;
  return `${d}${({ 1: "st", 2: "nd", 3: "rd" } as Record<number, string>)[d % 10] ?? "th"}`;
}
