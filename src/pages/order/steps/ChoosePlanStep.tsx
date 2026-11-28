import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import type { Catalogue, Journey2Session } from "@/lib/journey2/client";
import type { OrderSelection } from "@/lib/journey2/selection";
import PlanStep from "./PlanStep";
import RouterStep from "./RouterStep";
import ExtrasStep from "./ExtrasStep";
import JourneyTermsNote from "./JourneyTermsNote";

export type ChoiceSave = ["plan" | "router" | "extras", Record<string, unknown>];

/**
 * V2 "Choose your plan" — speed, contract (no contract first), router and
 * extras on one screen. The server still receives the same three validated
 * saves, in the same order (plan → router → extras), so pricing, router
 * eligibility and the Digital Voice acknowledgement rules are unchanged.
 */
export default function ChoosePlanStep({
  catalogue, session, saving, onSave, onBack, onSelectionChange, addressConfirmedAutomatically = false,
}: {
  catalogue: Catalogue;
  session: Journey2Session;
  saving: boolean;
  onSave: (saves: ChoiceSave[]) => void;
  onBack: () => void;
  onSelectionChange?: (selection: OrderSelection) => void;
  addressConfirmedAutomatically?: boolean;
}) {
  const [choice, setChoice] = useState<OrderSelection>({});
  const [voiceAck, setVoiceAck] = useState(!!session.digital_voice_acknowledged);
  const [err, setErr] = useState<string | null>(null);

  const report = useCallback((next: OrderSelection) => {
    setChoice((current) => ({ ...current, ...next }));
    onSelectionChange?.(next);
  }, [onSelectionChange]);

  const bucket = choice.speed_bucket ?? null;
  const term = choice.plan_term ?? null;
  const router = choice.router ?? { option: "own" as const, payment_type: "none" as const };
  const addons = choice.addons ?? session.selected_addons ?? [];
  const hasVoice = addons.includes("digital_voice");

  const submit = () => {
    if (!bucket || !term) {
      setErr("Please choose a speed and contract.");
      return;
    }
    if (hasVoice && !voiceAck) {
      setErr("Please confirm you've read how Digital Voice and emergency calls work.");
      return;
    }
    setErr(null);
    onSave([
      ["plan", { speed_bucket: bucket, plan_term: term }],
      ["router", { router_option: router.option, router_payment_type: router.payment_type }],
      ["extras", { addons, digital_voice_acknowledged: hasVoice ? true : undefined }],
    ]);
  };

  return (
    <div className="space-y-6 border-4 border-foreground p-4 sm:p-6">
      <PlanStep
        embedded
        catalogue={catalogue}
        session={session}
        saving={saving}
        onSave={() => undefined}
        onBack={onBack}
        onSelectionChange={report}
        addressConfirmedAutomatically={addressConfirmedAutomatically}
      />
      <RouterStep
        embedded
        catalogue={catalogue}
        session={session}
        planTerm={term ?? session.plan_term}
        saving={saving}
        onSave={() => undefined}
        onBack={onBack}
        onSelectionChange={report}
      />
      <ExtrasStep
        embedded
        catalogue={catalogue}
        session={session}
        saving={saving}
        onSave={() => undefined}
        onBack={onBack}
        onSelectionChange={report}
        onVoiceAckChange={setVoiceAck}
      />

      {err && <p className="text-sm text-destructive" role="alert">{err}</p>}

      <div className="grid gap-3 sm:flex sm:flex-wrap">
        <Button type="button" variant="outline" onClick={onBack} className="w-full sm:w-auto">Back</Button>
        <Button type="button" disabled={saving || !bucket || !term} onClick={submit} className="w-full sm:w-auto">
          {saving ? "Saving…" : "Continue to your details"}
        </Button>
      </div>
      {addressConfirmedAutomatically && <JourneyTermsNote />}
    </div>
  );
}
