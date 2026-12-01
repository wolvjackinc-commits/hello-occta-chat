import { money, type Catalogue, type Journey2Session } from "@/lib/journey2/client";
import { oneOffTotal } from "@/lib/journey2/conversion";
import { selectionDiffers, selectionTotals, type OrderSelection } from "@/lib/journey2/selection";
import Ollie from "@/components/brand/Ollie";
import { STARTER_QUIP, useOllieQuip, usePriceDelta } from "./liveBill";

export default function MobileOrderTotal({
  session,
  catalogue = null,
  selection = null,
}: {
  session: Journey2Session;
  catalogue?: Catalogue | null;
  selection?: OrderSelection | null;
}) {
  const price = session.price_snapshot;
  const live = selectionTotals(catalogue, session, selection);
  const showLive = selectionDiffers(live, price, price ? oneOffTotal(price) : 0);
  const monthly = showLive && live ? live.monthly : price?.monthly_total_incl_vat ?? null;
  const delta = usePriceDelta(monthly);
  const ollie = useOllieQuip(selection);
  if (!price && !live) return null;
  const oneOff = showLive && live ? live.oneOff : oneOffTotal(price!);
  return (
    <div className="mb-4 border-2 border-foreground bg-background p-3 lg:hidden" aria-live="polite">
      <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
        <span className="flex items-baseline gap-2">
          <strong>{money(monthly)}/month</strong>
          {delta && (
            <span key={delta.key} className="animate-in fade-in zoom-in-50 duration-300 bg-foreground px-1.5 py-0.5 font-display text-xs leading-none text-background">
              {delta.text}
            </span>
          )}
        </span>
        <span>{money(oneOff)} one-off</span>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        {showLive ? "Your current selection · includes VAT. Confirmed when you continue." : "Saved choices · includes VAT."}
      </p>
      {showLive && ollie.text !== STARTER_QUIP && (
        <div className="mt-2 flex items-center gap-2">
          <Ollie mood={ollie.talking ? "talk" : "idle"} size={32} decorative still />
          <p className="text-xs leading-snug">{ollie.text}</p>
        </div>
      )}
      <a href="#order-summary" className="mt-2 inline-flex min-h-11 items-center text-sm underline">View full cost breakdown</a>
    </div>
  );
}
