import type { AddonId, Catalogue, Journey2Session, PlanTerm, PriceSnapshot, RouterOption, RouterPayType, SpeedBucket } from "./client";

/* The customer's current, not-yet-saved choices on the plan, router and extras
   screens. The summary prices them straight from the catalogue the steps are
   already showing, so it updates the moment something is picked. The saved,
   server-resolved price snapshot stays the source of truth and replaces this as
   soon as Continue is saved. */

export type OrderSelection = {
  speed_bucket?: SpeedBucket | null;
  plan_term?: PlanTerm | null;
  router?: { option: RouterOption; payment_type: RouterPayType } | null;
  addons?: AddonId[];
};

export type SelectionTotals = { planLabel: string; monthly: number; oneOff: number };

const round2 = (n: number) => Math.round(n * 100) / 100;

const BUCKET_LABELS: Record<SpeedBucket, string> = {
  essential: "Essential Fibre",
  superfast: "Superfast Fibre",
  ultrafast: "Ultrafast Fibre",
  gigabit: "Gigabit Fibre",
};

/** A customer-facing plan name, never the internal bucket id. */
export function planLabel(snapshot: PriceSnapshot | null | undefined, catalogue: Catalogue | null, bucket?: SpeedBucket | null): string {
  const id = bucket ?? snapshot?.speed_bucket ?? null;
  if (snapshot?.plan_label) return snapshot.plan_label;
  const fromCatalogue = id ? catalogue?.plans.find((p) => p.speed_bucket === id)?.label : undefined;
  return fromCatalogue ?? (id ? BUCKET_LABELS[id] ?? id : "");
}

/** Resolves the selection (falling back to saved choices) against the catalogue. */
function resolveSelection(catalogue: Catalogue, session: Journey2Session, selection: OrderSelection | null) {
  const bucket = selection?.speed_bucket ?? session.speed_bucket;
  const term = selection?.plan_term ?? session.plan_term;
  const plan = catalogue.plans.find((p) => p.speed_bucket === bucket);
  const priced = plan && term ? plan.terms[term] : undefined;
  if (!plan || !priced || !term) return null;

  const savedRouter = session.router_option
    ? { option: session.router_option.router_option, payment_type: session.router_option.router_payment_type }
    : null;
  const routerChoice = selection?.router !== undefined ? selection.router : savedRouter;
  const router = routerChoice
    ? catalogue.routers.find((r) => r.option === routerChoice.option && r.payment_type === routerChoice.payment_type)
    : undefined;
  const addonIds = selection?.addons ?? session.selected_addons ?? [];
  const extras = addonIds
    .map((id) => catalogue.extras.find((e) => e.id === id))
    .filter((e): e is Catalogue["extras"][number] => Boolean(e));
  return { plan, term, priced, router, extras };
}

/** Totals for the current selection, or null when the catalogue can't price it exactly. */
export function selectionTotals(
  catalogue: Catalogue | null,
  session: Journey2Session,
  selection: OrderSelection | null,
): SelectionTotals | null {
  if (!catalogue) return null;
  const resolved = resolveSelection(catalogue, session, selection);
  if (!resolved) return null;
  const { plan, priced, router, extras } = resolved;
  const addonsMonthly = extras.reduce((sum, e) => sum + e.monthly, 0);

  return {
    planLabel: plan.label,
    monthly: round2(priced.monthly_incl_vat + (router?.monthly ?? 0) + addonsMonthly),
    oneOff: round2((router?.one_off ?? 0) + (priced.setup_one_off ?? catalogue.setup?.one_off ?? 0)),
  };
}

export type SelectionLine = { id: string; label: string; monthly: number };

const SHORT_TERM: Record<PlanTerm, string> = {
  price_lock_24: "Price Lock 24",
  flex_30: "Flex 30",
};

/**
 * The current selection as monthly bill lines (plan, router, extras), priced
 * exactly as selectionTotals prices them, so the lines always add up to its
 * monthly total. Null when the catalogue can't price the selection.
 */
export function selectionLines(
  catalogue: Catalogue | null,
  session: Journey2Session,
  selection: OrderSelection | null,
): SelectionLine[] | null {
  if (!catalogue) return null;
  const resolved = resolveSelection(catalogue, session, selection);
  if (!resolved) return null;
  const { plan, term, priced, router, extras } = resolved;
  const lines: SelectionLine[] = [
    { id: `plan:${plan.speed_bucket}:${term}`, label: `${plan.label}, ${SHORT_TERM[term]}`, monthly: round2(priced.monthly_incl_vat) },
  ];
  if (router) lines.push({ id: `router:${router.option}:${router.payment_type}`, label: router.label, monthly: round2(router.monthly) });
  for (const e of extras) lines.push({ id: `addon:${e.id}`, label: e.label, monthly: round2(e.monthly) });
  return lines;
}

/** True when the live selection would change what the saved summary shows. */
export function selectionDiffers(totals: SelectionTotals | null, snapshot: PriceSnapshot | null | undefined, oneOffSaved: number): boolean {
  if (!totals) return false;
  if (!snapshot) return true;
  return Math.abs(totals.monthly - snapshot.monthly_total_incl_vat) > 0.004 || Math.abs(totals.oneOff - oneOffSaved) > 0.004;
}
