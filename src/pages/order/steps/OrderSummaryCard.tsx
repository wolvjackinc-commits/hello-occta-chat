import { oneOffTotal } from "@/lib/journey2/conversion";
import { Gift, Info } from "lucide-react";
import { money, PLAN_TERM_LABEL, SPEED_ESTIMATES, type Catalogue, type Journey2Session } from "@/lib/journey2/client";
import { planLabel, selectionDiffers, selectionLines, selectionTotals, type OrderSelection } from "@/lib/journey2/selection";
import Ollie from "@/components/brand/Ollie";
import SetupCharge, { ADVANCED_INSTALL_NOTE } from "./SetupCharge";
import { useOllieQuip, usePriceDelta } from "./liveBill";

/**
 * Live order summary. Every charge comes from the server-resolved price
 * snapshot. Promotional cash is shown separately and never netted off price.
 */
export default function OrderSummaryCard({
  session,
  embedded = false,
  catalogue = null,
  selection = null,
}: {
  session: Journey2Session;
  embedded?: boolean;
  catalogue?: Catalogue | null;
  /** Unsaved choices on the current screen, priced live from the catalogue. */
  selection?: OrderSelection | null;
}) {
  const p = session.price_snapshot;
  const campaign = session.campaign_snapshot;
  const live = selectionTotals(catalogue, session, selection);
  const lines = selectionLines(catalogue, session, selection);
  const delta = usePriceDelta(live?.monthly ?? null);
  const ollie = useOllieQuip(selection);
  // The bill builds as the customer chooses: each line drops in, the total
  // shows what just changed, and Ollie has a word about the latest pick.
  const liveBox = live && selectionDiffers(live, p, p ? oneOffTotal(p) : 0) ? (
    <div className="mb-4 border-2 border-foreground bg-primary/15 p-3" aria-live="polite">
      <p className="font-display uppercase text-xs tracking-widest">Your current selection</p>
      <p className="mt-1 text-sm font-semibold">{live.planLabel}</p>
      {lines && lines.length > 1 && (
        <ul className="mt-2 space-y-1 text-sm">
          {lines.map((line) => (
            <li key={line.id} className="flex justify-between gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
              <span>{line.label}</span>
              <span className="shrink-0 font-medium tabular-nums">{money(line.monthly)}/mo</span>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
        <span className="flex items-baseline gap-2">
          <span className="font-display text-2xl leading-none">{money(live.monthly)}<span className="text-sm">/month</span></span>
          {delta && (
            <span key={delta.key} className="animate-in fade-in zoom-in-50 duration-300 bg-foreground px-1.5 py-0.5 font-display text-sm leading-none text-background">
              {delta.text}
            </span>
          )}
        </span>
        <span className="text-sm">{money(live.oneOff)} one-off</span>
      </div>
      <p className="mt-1 text-[11px] text-muted-foreground">Includes VAT. Confirmed when you continue.</p>
      <div className="mt-3 flex items-center gap-3 border-t-2 border-foreground/15 pt-3">
        <Ollie mood={ollie.talking ? "talk" : "idle"} size={44} decorative />
        <p className="text-sm leading-snug">{ollie.text}</p>
      </div>
    </div>
  ) : null;
  if (!p) {
    return (
      <aside id={embedded ? undefined : "order-summary"} tabIndex={-1} className="border-4 border-foreground p-5">
        <h2 className="font-display uppercase text-sm tracking-widest mb-2">Your order</h2>
        {liveBox ?? <p className="text-sm text-muted-foreground">Choose a plan and your exact price appears here — no estimates.</p>}
        {session.campaign_code === "SWITCH50" && (
          <div className="mt-4 border-2 border-primary bg-primary/10 p-3 text-xs">
            <p className="font-display uppercase">SWITCH50 detected</p>
            <p className="mt-1 text-muted-foreground">Choose eligible Essential Fibre with Price Lock 24 to receive the £50 Switch Cash offer.</p>
          </div>
        )}
      </aside>
    );
  }
  const addons = p.addons ?? [];
  const oneOff = oneOffTotal(p);
  const est = SPEED_ESTIMATES[p.speed_bucket];
  return (
    <aside id={embedded ? undefined : "order-summary"} tabIndex={-1} className="border-4 border-foreground p-5">
      <h2 className="font-display uppercase text-sm tracking-widest mb-3">Your saved order</h2>
      <p className="mb-3 text-xs text-muted-foreground">Includes choices saved with Continue. Review any changes before accepting your contract.</p>
      {liveBox}

      {campaign?.code === "SWITCH50" && campaign.eligible && (
        <div className="mb-4 border-4 border-primary bg-primary/10 p-4">
          <div className="flex items-center gap-2 font-display uppercase">
            <Gift className="h-4 w-4" aria-hidden="true" />
            SWITCH50 applied — {money(campaign.reward_amount)} Switch Cash
          </div>
          <p className="mt-1 text-xs">
            Your broadband remains <strong>{money(p.monthly_total_incl_vat)}/month including VAT</strong>. The cash reward is separate from your monthly price.
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">{campaign.payout_rule}</p>
        </div>
      )}

      {session.campaign_code === "SWITCH50" && campaign && !campaign.eligible && (
        <div className="mb-4 border-2 border-foreground/30 bg-muted/40 p-3 text-xs">
          <div className="flex items-center gap-2 font-display uppercase"><Info className="h-4 w-4" /> SWITCH50 not applied to this selection</div>
          <p className="mt-1 text-muted-foreground">The £50 reward is for eligible new residential Essential Fibre Price Lock 24 orders. You can go back and choose that combination where available.</p>
        </div>
      )}

      <dl className="space-y-2 text-sm">
        <div className="flex justify-between gap-3">
          <dt className="text-muted-foreground">Plan</dt>
          <dd className="text-right font-medium">{planLabel(p, catalogue)}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-muted-foreground">Term</dt>
          <dd className="text-right font-medium">{PLAN_TERM_LABEL[p.plan_term]}</dd>
        </div>
        {est && (
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Estimated speed</dt>
            <dd className="text-right font-medium">{est.download} Mbps down / {est.upload} Mbps up</dd>
          </div>
        )}
        {p.router && (
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Router</dt>
            <dd className="text-right font-medium">{p.router.label}<span className="block text-xs">{money(p.router.monthly)}/month · {money(p.router.oneOff)} one-off</span></dd>
          </div>
        )}
        {addons.map((a) => (
          <div key={a.id} className="flex justify-between gap-3">
            <dt className="text-muted-foreground">{a.label}</dt>
            <dd className="text-right font-medium">{money(a.monthly)}/mo</dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 border-t-2 border-foreground pt-3 space-y-1 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Monthly excluding VAT</span>
          <span>{money(p.monthly_total_ex_vat)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">VAT</span>
          <span>{money(p.vat_amount)}</span>
        </div>
        <div className="flex justify-between font-display uppercase text-lg pt-1">
          <span>Monthly total</span>
          <span>{money(p.monthly_total_incl_vat)}</span>
        </div>
        <p className="text-[11px] text-muted-foreground">Includes VAT. Cashback, where eligible, is not deducted from this price.</p>
      </div>

      <div className="mt-4 border-t-2 border-foreground pt-3 space-y-1 text-sm">
        {p.setup && (
          <div className="flex justify-between gap-3">
            <span className="text-muted-foreground">{p.setup.label}</span>
            <SetupCharge oneOff={p.setup.oneOff} wasOneOff={p.setup.wasOneOff} />
          </div>
        )}
        {p.setup?.wasOneOff ? (
          <p className="text-[11px] text-muted-foreground">Limited-time offer. {ADVANCED_INSTALL_NOTE}</p>
        ) : null}
        {p.router && p.router.oneOff > 0 && (
          <div className="flex justify-between">
            <span className="text-muted-foreground">{p.router.label} (one-off)</span>
            <span>{money(p.router.oneOff)}</span>
          </div>
        )}
        <div className="flex justify-between font-bold">
          <span>One-off total</span>
          <span>{money(oneOff)}</span>
        </div>
      </div>

      <p className="mt-4 text-xs text-muted-foreground">
        Nothing is charged now. You'll review your Contract Summary, Contract Information and payment details before your order is placed.
      </p>
    </aside>
  );
}
