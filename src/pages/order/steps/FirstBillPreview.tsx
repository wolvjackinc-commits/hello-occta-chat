import { money } from "@/lib/journey2/client";
import { ordinalDay, prettyShortDate, type FirstBillEstimate } from "@/lib/journey2/firstBill";

/**
 * "What you'll pay" box: £0 today, then the pro-rata first bill (estimated from
 * the preferred start date), then the regular monthly price. Payment is by
 * Direct Debit only — nothing is collected online.
 */
export default function FirstBillPreview({
  estimate,
  anchorDay,
  anchorChosen,
}: {
  estimate: FirstBillEstimate | null;
  anchorDay: number;
  /** False before the customer has picked a billing day (it defaults to the 1st). */
  anchorChosen: boolean;
}) {
  if (!estimate) return null;
  const e = estimate;
  return (
    <section className="border-2 border-foreground bg-primary/10 p-4 text-sm" aria-live="polite" aria-label="What you'll pay">
      <h2 className="font-display uppercase text-xs tracking-widest">What you'll pay</h2>
      <dl className="mt-3 space-y-2">
        <div className="flex items-baseline justify-between gap-3">
          <dt>Today</dt>
          <dd className="font-display text-lg leading-none">{money(0)}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-3">
          <dt>
            First bill{e.isProRata ? ", only the days you use" : ""}
            <span className="block text-xs text-muted-foreground">
              {e.isProRata
                ? `${e.billableDays} of ${e.fullCycleDays} days (${prettyShortDate(e.liveDate)} to ${prettyShortDate(e.periodLastDay)}): ${money(e.proRata)}`
                : `First full month from ${prettyShortDate(e.liveDate)}: ${money(e.proRata)}`}
              {e.oneOff > 0 ? ` + ${money(e.oneOff)} one-off` : ""}
            </span>
          </dt>
          <dd className="font-display text-lg leading-none">{money(e.total)}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-3">
          <dt>
            Then every month
            <span className="block text-xs text-muted-foreground">Billed on the {ordinalDay(anchorDay)} from {prettyShortDate(e.nextBillDate)}</span>
          </dt>
          <dd className="font-display text-lg leading-none">{money(e.monthly)}</dd>
        </div>
      </dl>
      <p className="mt-3 text-[11px] text-muted-foreground">
        Estimate based on going live on {prettyShortDate(e.liveDate)}
        {anchorChosen ? "" : " and billing on the 1st (you choose your billing day later)"}. Your first bill is only
        for days your broadband is live — if the live date moves, the amount follows it. All bills are collected by
        Direct Debit after we've given you advance notice.
      </p>
    </section>
  );
}
