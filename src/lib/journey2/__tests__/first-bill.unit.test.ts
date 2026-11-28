import { describe, expect, it } from "vitest";
import { estimateFirstBill, firstBillFromSnapshot, ordinalDay, proRataMinor } from "../firstBill";
import type { PriceSnapshot } from "../client";

describe("checkout first-bill estimate", () => {
  it("charges only the live days up to the first billing day", () => {
    // Live 15 Jan, billing on the 1st: 17 of 31 days (same as the first-invoice worker).
    const bill = estimateFirstBill({ monthlyInclVat: 31, oneOffInclVat: 0, liveDate: "2026-01-15", anchorDay: 1 });
    expect(bill).toMatchObject({
      nextBillDate: "2026-02-01", periodLastDay: "2026-01-31",
      billableDays: 17, fullCycleDays: 31, isProRata: true, proRata: 17, total: 17, monthly: 31,
    });
  });

  it("adds one-off charges to the first bill and rounds like the invoice", () => {
    // £29.99 × 20/31 = £19.348… → £19.35, plus a £59.99 router purchase.
    const bill = estimateFirstBill({ monthlyInclVat: 29.99, oneOffInclVat: 59.99, liveDate: "2026-12-12", anchorDay: 1 });
    expect(bill).toMatchObject({ billableDays: 20, fullCycleDays: 31, proRata: 19.35, oneOff: 59.99, total: 79.34 });
    expect(proRataMinor(2999, 20, 31, true)).toBe(1935);
  });

  it("bills a full month when the service goes live on the billing day", () => {
    const bill = estimateFirstBill({ monthlyInclVat: 25, oneOffInclVat: 0, liveDate: "2026-04-05", anchorDay: 5 });
    expect(bill).toMatchObject({ isProRata: false, proRata: 25, nextBillDate: "2026-05-05" });
  });

  it("follows the chosen billing day across the year end", () => {
    const bill = estimateFirstBill({ monthlyInclVat: 31, oneOffInclVat: 0, liveDate: "2026-12-20", anchorDay: 5 });
    expect(bill).toMatchObject({ nextBillDate: "2027-01-05", billableDays: 16, fullCycleDays: 31, proRata: 16 });
  });

  it("never estimates from bad input", () => {
    expect(estimateFirstBill({ monthlyInclVat: 30, oneOffInclVat: 0, liveDate: "not-a-date", anchorDay: 1 })).toBeNull();
    expect(estimateFirstBill({ monthlyInclVat: 0, oneOffInclVat: 0, liveDate: "2026-01-15", anchorDay: 1 })).toBeNull();
    expect(firstBillFromSnapshot(null, "2026-01-15", 1)).toBeNull();
    expect(firstBillFromSnapshot({ monthly_total_incl_vat: 30 } as PriceSnapshot, null, 1)).toBeNull();
  });

  it("uses the snapshot's authoritative one-off total", () => {
    const snap = { monthly_total_incl_vat: 31, one_off_total_incl_vat: 10, setup: { oneOff: 99 } } as unknown as PriceSnapshot;
    expect(firstBillFromSnapshot(snap, "2026-01-15", null)).toMatchObject({ proRata: 17, oneOff: 10, total: 27 });
  });

  it("writes billing days as ordinals", () => {
    expect([1, 2, 3, 5, 11, 12, 13, 21, 22, 28].map(ordinalDay)).toEqual(["1st", "2nd", "3rd", "5th", "11th", "12th", "13th", "21st", "22nd", "28th"]);
  });
});
