import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { money, type AddonId, type Catalogue, type Journey2Session } from "@/lib/journey2/client";
import type { OrderSelection } from "@/lib/journey2/selection";

export default function ExtrasStep({
  catalogue, session, saving, onSave, onBack, onSelectionChange, embedded = false, onVoiceAckChange,
}: {
  catalogue: Catalogue;
  session: Journey2Session;
  saving: boolean;
  onSave: (payload: Record<string, unknown>) => void;
  onBack: () => void;
  /** Reports the unsaved choice so the order summary can price it live. */
  onSelectionChange?: (selection: OrderSelection) => void;
  /** Part of the combined "Choose your plan" screen: no own border or buttons. */
  embedded?: boolean;
  /** Reports the Digital Voice acknowledgement so the combined screen can gate Continue. */
  onVoiceAckChange?: (acknowledged: boolean) => void;
}) {
  const [selected, setSelected] = useState<AddonId[]>(session.selected_addons ?? []);
  useEffect(() => {
    onSelectionChange?.({ addons: selected });
  }, [selected, onSelectionChange]);
  const [voiceAck, setVoiceAck] = useState(!!session.digital_voice_acknowledged);
  useEffect(() => {
    onVoiceAckChange?.(voiceAck);
  }, [voiceAck, onVoiceAckChange]);
  const [err, setErr] = useState<string | null>(null);
  const toggle = (id: AddonId) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  const hasVoice = selected.includes("digital_voice");

  const submit = () => {
    if (hasVoice && !voiceAck) {
      setErr("Please confirm you've read how Digital Voice and emergency calls work.");
      return;
    }
    setErr(null);
    onSave({ addons: selected, digital_voice_acknowledged: hasVoice ? true : undefined });
  };

  return (
    <div className={embedded ? "space-y-4 border-t-2 border-foreground pt-5" : "border-4 border-foreground p-4 sm:p-6 space-y-5"}>
      <div>
        {embedded
          ? <h2 className="font-display uppercase text-lg">Extras</h2>
          : <h1 className="font-display uppercase text-2xl">Extras</h1>}
        <p className="text-sm text-muted-foreground mt-1">
          Optional. Add nothing and your price stays exactly as shown in your summary.
        </p>
      </div>

      {catalogue.extras.length === 0 ? (
        <p className="text-sm text-muted-foreground">No extras are available for this plan.</p>
      ) : (
        <fieldset className="space-y-3">
          <legend className="sr-only">Optional extras</legend>
          {catalogue.extras.map((e) => {
            const on = selected.includes(e.id);
            return (
              <label key={e.id}
                className={`flex items-center justify-between gap-4 border-2 p-4 cursor-pointer ${on ? "border-foreground bg-muted" : "border-border"}`}>
                <span className="flex items-center gap-3">
                  <input type="checkbox" checked={on} onChange={() => toggle(e.id)} className="h-4 w-4" />
                  <span className="font-display uppercase">{e.label}</span>
                </span>
                <span className="font-bold whitespace-nowrap">{money(e.monthly)}<span className="text-xs font-normal">/mo</span></span>
              </label>
            );
          })}
        </fieldset>
      )}

      {hasVoice && (
        <div className="border-2 border-foreground p-4 space-y-3">
          <h2 className="font-display uppercase text-sm tracking-widest">Digital Voice — please read</h2>
          <p className="text-sm text-muted-foreground">
            Digital Voice calls, including 999, work over your broadband. They will not work during a power cut or a
            broadband outage unless you have a backup, and your location isn't sent automatically in the same way as a
            traditional landline. Tell us at the next step if anyone at your address relies on the phone for care or a
            medical alarm.
          </p>
          <label className="flex items-start gap-3 text-sm leading-relaxed">
            <input type="checkbox" checked={voiceAck} onChange={(e) => setVoiceAck(e.target.checked)} className="mt-1 h-4 w-4" />
            I've read and understood how Digital Voice and emergency calls work.
          </label>
        </div>
      )}

      {!embedded && session.price_snapshot && (
        <p className="border-2 border-foreground p-3 text-sm" aria-live="polite">
          With these extras: <strong>{money(session.price_snapshot.monthly_total_incl_vat - (session.price_snapshot.addons ?? []).reduce((total, addon) => total + addon.monthly, 0) + catalogue.extras.filter((extra) => selected.includes(extra.id)).reduce((total, extra) => total + extra.monthly, 0))}/month including VAT</strong>. Confirmed when you continue.
        </p>
      )}

      {err && <p className="text-sm text-destructive" role="alert">{err}</p>}

      {!embedded && (
        <div className="grid gap-3 sm:flex sm:flex-wrap">
          <Button type="button" variant="outline" onClick={onBack}>Back</Button>
          <Button type="button" disabled={saving} onClick={submit}>
            {saving ? "Saving…" : selected.length ? "Continue with extras" : "Continue without extras"}
          </Button>
        </div>
      )}
    </div>
  );
}