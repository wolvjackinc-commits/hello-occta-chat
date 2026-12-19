import { comparisonTerm, planSavings } from "@/lib/journey2/conversion";
import { useEffect, useState } from "react";
import { Gift, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { money, PLAN_TERM_LABEL, SPEED_ESTIMATES, type Catalogue, type Journey2Session, type PlanTerm, type SpeedBucket } from "@/lib/journey2/client";
import { clearPreferredSpeedBucket, getPreferredSpeedBucket } from "@/lib/journey2/prefill";
import type { OrderSelection } from "@/lib/journey2/selection";
import JourneyTermsNote from "./JourneyTermsNote";
import SetupCharge, { ADVANCED_INSTALL_NOTE } from "./SetupCharge";

export default function PlanStep({
  catalogue, session, saving, onSave, onBack, onSelectionChange, addressConfirmedAutomatically = false,
}: {
  catalogue: Catalogue;
  session: Journey2Session;
  saving: boolean;
  onSave: (payload: Record<string, unknown>) => void;
  onBack: () => void;
  /** Reports the unsaved choice so the order summary can price it live. */
  onSelectionChange?: (selection: OrderSelection) => void;
  /** The address screen was skipped: show the address with a Change link, and the opening terms note. */
  addressConfirmedAutomatically?: boolean;
}) {
  const preferred = getPreferredSpeedBucket();
  const verifiedEvidence = session.supplier_availability_snapshot;
  const hasVerifiedEvidence = !!verifiedEvidence?.verified && Array.isArray(verifiedEvidence?.eligible_occta_plans);
  // Without verified network evidence, show the current OCCTA retail bands —
  // no address-specific availability is claimed.
  const verifiedBuckets = new Set(hasVerifiedEvidence ? verifiedEvidence!.eligible_occta_plans : catalogue.plans.map((p) => p.speed_bucket));
  const verifiedPlans = catalogue.plans.filter((p) => verifiedBuckets.has(p.speed_bucket));
  const preferredIsAvailable = preferred && verifiedPlans.some((p) => p.speed_bucket === preferred);
  const initialBucket = session.speed_bucket && verifiedBuckets.has(session.speed_bucket)
    ? session.speed_bucket
    : (preferredIsAvailable ? preferred : verifiedPlans[0]?.speed_bucket) ?? null;
  const [bucket, setBucket] = useState<SpeedBucket | null>(initialBucket);
  const [term, setTerm] = useState<PlanTerm>(session.plan_term ?? "price_lock_24");

  const plan = verifiedPlans.find((p) => p.speed_bucket === bucket) ?? null;
  const availableTerms = plan ? (Object.keys(plan.terms) as PlanTerm[]) : [];
  const activeTerm = availableTerms.includes(term)
    ? term
    : availableTerms.includes("price_lock_24")
      ? "price_lock_24"
      : availableTerms[0];
  const priced = plan && activeTerm ? plan.terms[activeTerm] : null;
  // Setup differs by contract type; never show one term's setup for the other.
  const setupFor = (info: { setup_one_off?: number; setup_label?: string } | null | undefined) =>
    info?.setup_one_off != null
      ? { label: info.setup_label ?? "Setup", one_off: info.setup_one_off }
      : catalogue.setup;

  const flex = plan?.terms.flex_30?.monthly_incl_vat;
  const lock = plan?.terms.price_lock_24?.monthly_incl_vat;
  const savings = planSavings(flex, lock);
  const est = plan
    ? {
        download: plan.estimated_download_mbps ?? SPEED_ESTIMATES[plan.speed_bucket]?.download ?? 0,
        upload: plan.estimated_upload_mbps ?? SPEED_ESTIMATES[plan.speed_bucket]?.upload ?? 0,
      }
    : null;
  const switch50 = session.campaign_code === "SWITCH50";

  useEffect(() => {
    onSelectionChange?.({ speed_bucket: bucket, plan_term: activeTerm ?? null });
  }, [bucket, activeTerm, onSelectionChange]);

  const savePlan = () => {
    if (!bucket || !activeTerm) return;
    clearPreferredSpeedBucket();
    onSave({ speed_bucket: bucket, plan_term: activeTerm });
  };

  return (
    <div className="space-y-5 border-4 border-foreground p-4 sm:p-6">
      <div>
        <h1 className="font-display uppercase text-2xl">Pick your speed</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {hasVerifiedEvidence ? "These are the OCCTA prices for plans confirmed for your installation address, including VAT." : "These are OCCTA's current plans and prices, including VAT. Speeds shown are OCCTA plan estimates."} No teaser rates and no scheduled mid-contract price rises on Price Lock.
        </p>
        {addressConfirmedAutomatically && session.service_address && (
          <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 border-2 border-foreground/20 bg-muted/30 px-3 py-2 text-sm">
            <span className="text-muted-foreground">Installing at</span>
            <strong>{[session.service_address.address_line_1, session.service_address.town, session.service_address.postcode].filter(Boolean).join(", ")}</strong>
            <button type="button" onClick={onBack} className="ml-auto text-xs underline">Change</button>
          </p>
        )}
      </div>

      {switch50 && (
        <div className="border-4 border-primary bg-primary/10 p-4 text-sm">
          <div className="flex items-center gap-2 font-display uppercase"><Gift className="h-4 w-4" /> Your SWITCH50 offer</div>
          <p className="mt-1">Choose <strong>Essential Fibre + Price Lock 24</strong> where available to receive <strong>£50 Switch Cash</strong>. The reward is separate from the monthly broadband price.</p>
        </div>
      )}

      <fieldset className="space-y-3">
        <legend className="font-display uppercase text-xs tracking-widest mb-2">Speed</legend>
        {verifiedPlans.map((p) => {
          const selected = p.speed_bucket === bucket;
          const shownTerm = comparisonTerm(p, term);
          const shownPrice = shownTerm ? p.terms[shownTerm]?.monthly_incl_vat : undefined;
          const down = p.estimated_download_mbps ?? SPEED_ESTIMATES[p.speed_bucket]?.download ?? 0;
          const up = p.estimated_upload_mbps ?? SPEED_ESTIMATES[p.speed_bucket]?.upload ?? 0;
          const rewardPlan = switch50 && p.speed_bucket === "essential";
          return (
            <label key={p.speed_bucket}
              className={`relative flex cursor-pointer flex-col items-stretch gap-3 border-2 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 ${selected ? "border-foreground bg-muted" : rewardPlan ? "border-primary" : "border-border"}`}>
              {rewardPlan && <span className="self-start bg-primary px-2 py-0.5 font-display text-[10px] uppercase text-primary-foreground sm:absolute sm:right-2 sm:top-2">£50 Switch Cash eligible</span>}
              <span className="flex min-w-0 items-start gap-3 sm:pr-32">
                <input type="radio" name="j2-speed" checked={selected}
                  onChange={() => setBucket(p.speed_bucket)} className="mt-0.5 h-4 w-4 shrink-0" />
                <span className="min-w-0">
                  <span className="block font-display uppercase">{p.label}</span>
                  <span className="block text-xs font-medium">
                    Estimated download up to {down} Mbps · estimated upload up to {up} Mbps
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {Object.keys(p.terms).length > 1 ? "Flex 30 or Price Lock 24" : PLAN_TERM_LABEL[Object.keys(p.terms)[0] as PlanTerm]}
                  </span>
                </span>
              </span>
              <span className="whitespace-nowrap pl-7 text-left sm:pl-0 sm:text-right">
                <span className="block font-bold">{shownPrice == null ? "Unavailable" : money(shownPrice)}<span className="text-xs font-normal">/mo</span></span>
                <span className="block text-[11px] text-muted-foreground">incl. VAT · {shownTerm === "flex_30" ? "Flex 30" : "Price Lock 24"}</span>
              </span>
            </label>
          );
        })}
      </fieldset>

      {est && (
        <p className="text-xs border-2 border-foreground p-3">
          Estimated speeds for your selected band: up to {est.download} Mbps download and up to {est.upload} Mbps upload.
          These are estimates, not guarantees. The service and speed information included in your Contract Summary and Contract Information forms part of what you review before accepting the agreement.
        </p>
      )}

      {plan && (
        <fieldset className="space-y-3">
          <legend className="font-display uppercase text-xs tracking-widest mb-2">Contract type</legend>
          {availableTerms.map((t) => {
            const selected = t === activeTerm;
            const info = plan.terms[t]!;
            const rewardTerm = switch50 && bucket === "essential" && t === "price_lock_24";
            return (
              <label key={t}
                className={`relative flex cursor-pointer flex-col items-stretch gap-3 border-2 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 ${selected ? "border-foreground bg-muted" : rewardTerm ? "border-primary" : "border-border"}`}>
                {rewardTerm && <span className="self-start bg-primary px-2 py-0.5 font-display text-[10px] uppercase text-primary-foreground sm:absolute sm:right-2 sm:top-2">SWITCH50</span>}
                <span className="flex min-w-0 items-start gap-3 sm:pr-24">
                  <input type="radio" name="j2-term" checked={selected} onChange={() => setTerm(t)} className="mt-0.5 h-4 w-4 shrink-0" />
                  <span className="min-w-0">
                    <span className="block font-display uppercase">{PLAN_TERM_LABEL[t]}</span>
                    <span className="block text-xs text-muted-foreground">
                      {t === "flex_30"
                        ? "No minimum term — 30 days' notice to leave."
                        : "Your recurring broadband price is fixed for the 24-month minimum term. If you leave during the minimum term and no penalty-free exit right applies, a fair-loss Early Termination Charge may apply. A separately valid network cease/migration charge may also apply where lawful and actually incurred."}
                    </span>
                  </span>
                </span>
                <span className="whitespace-nowrap pl-7 text-left sm:pl-0 sm:text-right">
                  <span className="block font-bold">{money(info.monthly_incl_vat)}<span className="text-xs font-normal">/mo</span></span>
                  <span className="block text-[11px] text-muted-foreground">{money(info.monthly_ex_vat)} + {money(info.vat_amount)} VAT</span>
                  {info.intro_offer && (
                    <span className="block text-[11px] font-semibold">
                      Broadband {money(info.intro_offer.broadband_monthly_incl_vat)}/mo for your first {info.intro_offer.full_months} monthly bills
                    </span>
                  )}
                  {info.setup_was_one_off ? (
                    <span className="block text-[11px] font-medium">
                      <SetupCharge oneOff={info.setup_one_off ?? 0} wasOneOff={info.setup_was_one_off} /> activation
                    </span>
                  ) : info.setup_one_off != null && (
                    <span className="block text-[11px] font-medium">
                      {info.setup_one_off > 0 ? `+ ${money(info.setup_one_off)} one-off setup` : "No setup charge"}
                    </span>
                  )}
                </span>
              </label>
            );
          })}
          {savings && (
            <p className="text-xs border-2 border-foreground p-3">
              Price Lock 24 is {money(savings.monthly)} less per month — {money(savings.over24Months)} over 24 months at today’s Flex 30 price, in exchange for a 24-month commitment. This comparison excludes router charges, extras and cashback; If a future Flex 30 contract change gives you a right to leave without penalty, OCCTA will give the required notice and explain that right.
            </p>
          )}
        </fieldset>
      )}

      {priced && (
        <div className="border-2 border-foreground p-4 text-sm" aria-live="polite">
          <p className="font-semibold">Selected broadband: {money(priced.monthly_incl_vat)}/month including VAT</p>
          {priced.intro_offer && (
            <p className="mt-1">
              Intro offer: broadband is {money(priced.intro_offer.broadband_monthly_incl_vat)} a month for any first part-month and your first {priced.intro_offer.full_months} monthly bills, then {money(priced.intro_offer.normal_broadband_monthly_incl_vat)} a month, fixed for the rest of the 24 months. Router and extras are charged at their normal price.
            </p>
          )}
          {priced.setup_credit_on_bill != null && (priced.setup_one_off ?? 0) > 0 && (
            <p className="mt-1">Your set-up charge is paid back as a credit on monthly bill {priced.setup_credit_on_bill}.</p>
          )}
          {priced.setup_was_one_off ? (
            <>
              <p className="mt-1">
                {priced.setup_label ?? "Network activation"}: <SetupCharge oneOff={priced.setup_one_off ?? 0} wasOneOff={priced.setup_was_one_off} />
                {" "}— limited-time offer, you save {money(priced.setup_was_one_off - (priced.setup_one_off ?? 0))}.
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">{ADVANCED_INSTALL_NOTE}</p>
            </>
          ) : (() => {
            const setup = setupFor(priced);
            return <p className="mt-1">{setup ? (setup.one_off > 0 ? `${setup.label}: ${money(setup.one_off)} one-off.` : `${setup.label}: no setup charge.`) : "Setup charge confirmed in your order summary."}</p>;
          })()}
          <p className="mt-1 text-xs text-muted-foreground">Next: use your own compatible router at no extra cost, or add an OCCTA WiFi 6 router. Optional extras are shown separately before you confirm.</p>
        </div>
      )}

      {verifiedPlans.length === 0 && (
        <p className="text-sm border-2 border-foreground p-4">
          We cannot show a broadband plan online for this address right now. Call 0800 260 6626 or email hello@occta.co.uk and we'll check it manually.
        </p>
      )}

      <div className="border-2 border-foreground/30 bg-muted/30 p-4 text-xs leading-relaxed">
        <div className="flex items-start gap-2">
          <Info className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            {hasVerifiedEvidence ? (
              <>
                <strong>Network confirmed:</strong> Network technology: <strong>{verifiedEvidence?.technology}</strong>. The address-specific minimum, normally available, maximum and advertised speeds for your selected plan are frozen into the Contract Summary and Contract Information you review before ordering.{" "}
              </>
            ) : (
              <>
                <strong>Plan speed estimates:</strong> Speeds shown are OCCTA's advertised estimates for each plan, not measurements for your address. Availability and actual line performance are subject to provisioning, and your Contract Summary states the speed basis used.{" "}
              </>
            )}
            OCCTA will not substitute another plan or price without your agreement.
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:flex sm:flex-wrap">
        <Button type="button" variant="outline" onClick={onBack} className="w-full sm:w-auto">Back</Button>
        <Button
          type="button"
          disabled={saving || !bucket || !activeTerm || !priced}
          onClick={savePlan}
          className="w-full sm:w-auto"
        >
          {saving ? "Saving…" : "Choose router for this plan"}
        </Button>
      </div>
      {addressConfirmedAutomatically && <JourneyTermsNote />}
    </div>
  );
}