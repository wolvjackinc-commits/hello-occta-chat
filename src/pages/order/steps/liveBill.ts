import { useEffect, useRef, useState } from "react";
import { money, type AddonId, type PlanTerm, type SpeedBucket } from "@/lib/journey2/client";
import type { OrderSelection } from "@/lib/journey2/selection";

/* Ollie's one-liners for the live bill. Copy only: prices always come from the
   catalogue lines next to them, never from here. */
const BAND_QUIPS: Record<SpeedBucket, string> = {
  essential: "Essential. Browsing, email and a bit of telly. Sensible.",
  superfast: "Superfast. The sweet spot for most homes.",
  ultrafast: "Ultrafast. For busy houses where everyone streams at once.",
  gigabit: "Gigabit. The fastest we do. Downloads, sorted.",
};

const TERM_QUIPS: Record<PlanTerm, string> = {
  price_lock_24: "Price Lock 24. Same monthly price for all 24 months. April can sulk.",
  flex_30: "Flex 30. Rolling monthly, 30 days' notice to leave. Commitment-shy. Respect.",
};

const ADDON_QUIPS: Record<AddonId, string> = {
  digital_voice: "A home phone over broadband. Your number comes too, where porting is available.",
  static_ip: "Static IP. Look at you, running servers.",
  priority_support: "Priority support. You'll jump the queue. Politely.",
  paper_billing: "Paper bills, posted to your door. Very civilised.",
};

export const STARTER_QUIP = "Pick away. Everything you choose lands on your bill straight away.";
const REMOVED_QUIP = "Gone. Your bill just got lighter.";

type Router = OrderSelection["router"];

function routerQuip(router: Router): string {
  if (!router || router.option === "own") return "Your own router? Free. We like you already.";
  if (router.option === "business") return "A business-grade router. Serious kit.";
  if (router.payment_type === "one_off") return "Bought outright. Pay once and it's yours.";
  return "Ours, paid monthly. It's very good at blinking.";
}

/** What Ollie says about the latest change, or null when nothing changed. */
export function quipFor(before: OrderSelection | null, after: OrderSelection | null): string | null {
  if (!after || before === after) return null;
  if (after.speed_bucket && after.speed_bucket !== before?.speed_bucket) return BAND_QUIPS[after.speed_bucket] ?? null;
  if (after.plan_term && after.plan_term !== before?.plan_term) return TERM_QUIPS[after.plan_term] ?? null;
  const r0 = before?.router;
  const r1 = after.router;
  if (r1 !== undefined && (r1?.option !== r0?.option || r1?.payment_type !== r0?.payment_type)) return routerQuip(r1);
  const a0 = before?.addons ?? [];
  const a1 = after.addons ?? [];
  const added = a1.find((id) => !a0.includes(id));
  if (added) return ADDON_QUIPS[added] ?? null;
  if (a0.some((id) => !a1.includes(id))) return REMOVED_QUIP;
  return null;
}

/** A short "+£4.95" tag whenever the monthly total moves; clears itself. */
export function usePriceDelta(value: number | null): { text: string; key: number } | null {
  const prev = useRef<number | null>(value);
  const [delta, setDelta] = useState<{ text: string; key: number } | null>(null);

  useEffect(() => {
    const before = prev.current;
    prev.current = value;
    const diff = before == null || value == null ? 0 : Math.round((value - before) * 100) / 100;
    if (Math.abs(diff) < 0.005) {
      setDelta(null);
      return;
    }
    setDelta({ text: `${diff > 0 ? "+" : "−"}${money(Math.abs(diff))}`, key: Date.now() });
    const timer = window.setTimeout(() => setDelta(null), 2000);
    return () => window.clearTimeout(timer);
  }, [value]);

  return delta;
}

/** Ollie's line for the latest choice, and whether he's mid-sentence. */
export function useOllieQuip(selection: OrderSelection | null | undefined): { text: string; talking: boolean } {
  const prev = useRef<OrderSelection | null>(selection ?? null);
  const [state, setState] = useState({ text: STARTER_QUIP, talking: false });
  const key = JSON.stringify(selection ?? null);

  useEffect(() => {
    const before = prev.current;
    const after = selection ?? null;
    prev.current = after;
    const line = quipFor(before, after);
    if (!line) {
      setState((s) => (s.talking ? { ...s, talking: false } : s));
      return;
    }
    setState({ text: line, talking: true });
    const timer = window.setTimeout(() => setState((s) => ({ ...s, talking: false })), 1800);
    return () => window.clearTimeout(timer);
    // The serialised key is the dependency: callers rebuild the object each render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return state;
}
