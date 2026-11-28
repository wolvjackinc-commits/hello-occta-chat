import { trackConversion } from "@/lib/journey2/conversionTracking";
import MobileOrderTotal from "./steps/MobileOrderTotal";
import JourneyRecovery from "./steps/JourneyRecovery";
import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { SEO } from "@/components/seo";
import OcctaLoader from "@/components/loading/OcctaLoader";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { journey2, journeyCapabilities, quoteTokenStore, type Catalogue, type Journey2Session } from "@/lib/journey2/client";
import { getAvailabilityPrefill } from "@/lib/journey2/prefill";
import { loadJourneyCatalogue, loadJourneySession } from "@/lib/journey2/route";
import type { OrderSelection } from "@/lib/journey2/selection";
import Journey2Progress from "./steps/Journey2Progress";
import OrderSummaryCard from "./steps/OrderSummaryCard";
import AddressStep from "./steps/AddressStep";
import ChoosePlanStep, { type ChoiceSave } from "./steps/ChoosePlanStep";
import DetailsStep from "./steps/DetailsStep";
import StartDateStep from "./steps/StartDateStep";
import BillingStep from "./steps/BillingStep";
import AgreementStep from "@/pages/quote/journey/AgreementStep";
import ReviewStep, { CompletedStep } from "@/pages/quote/journey/ReviewStep";

const PRE_CONTRACT_STEPS = ["address", "plan", "router", "extras", "details", "start_date"] as const;
/** Server steps shown together on the V2 "Choose your plan" screen. */
const CHOICE_STEPS: readonly string[] = ["plan", "router", "extras"];
type PreContractStep = typeof PRE_CONTRACT_STEPS[number];
type EditableStep = PreContractStep | "billing";
const NETWORK_RETRY_DELAY_MS = 450;
const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

/**
 * Steps whose Continue moves straight to the next screen while the save runs
 * in the background (each save takes ~2-5s). They only lead to another
 * pre-contract screen, so nothing binding depends on the round trip; the server
 * still validates every save, queued in order, and a failure brings the
 * customer back to that screen. Start date (which prepares the contract) and
 * billing stay blocking.
 */
const OPTIMISTIC_STEPS: readonly EditableStep[] = ["address", "plan", "router", "extras", "details"];

/** Mirrors what save_step changes on the server, so the next screen renders straight away. */
function applySaveLocally(s: Journey2Session, step: PreContractStep, payload: Record<string, any>): Journey2Session {
  const savedIdx = PRE_CONTRACT_STEPS.indexOf(step);
  const currentIdx = PRE_CONTRACT_STEPS.indexOf(s.current_step as PreContractStep);
  const next: Journey2Session = {
    ...s,
    // The saved price is re-resolved server-side; hide it rather than show a stale total.
    price_snapshot: null,
    current_step: currentIdx < 0 || savedIdx >= currentIdx ? PRE_CONTRACT_STEPS[savedIdx + 1] : s.current_step,
  };
  const details = (s.customer_details ?? {}) as Record<string, unknown>;
  if (step === "address") {
    next.customer_details = {
      ...details,
      ...(payload.contact_email ? { email: payload.contact_email } : {}),
      ...(payload.contact_full_name ? { full_name: payload.contact_full_name } : {}),
    } as Journey2Session["customer_details"];
    next.service_address = {
      postcode: payload.postcode,
      address_line_1: payload.address_line_1,
      address_line_2: payload.address_line_2 ?? null,
      town: payload.town,
      county: payload.county ?? null,
    };
    next.postcode = payload.postcode;
    next.supplier_availability_snapshot = null;
  } else if (step === "plan") {
    next.speed_bucket = payload.speed_bucket;
    next.plan_term = payload.plan_term;
  } else if (step === "router") {
    next.router_option = payload as Journey2Session["router_option"];
  } else if (step === "extras") {
    next.selected_addons = payload.addons;
    next.digital_voice_acknowledged = !!payload.digital_voice_acknowledged;
  } else if (step === "details") {
    next.customer_details = { ...details, ...payload } as Journey2Session["customer_details"];
  }
  return next;
}

/**
 * Journey 2 — one continuous ordering flow.
 *
 * Steps 1-5 are owned by the Journey 2 session. From the contract step onwards
 * the order is materialised into the existing quote/order_journey services and
 * the production-hardened contract, start date, Direct Debit and submission
 * steps are reused unchanged.
 */
export default function OrderJourney() {
  const { token } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [session, setSession] = useState<Journey2Session | null>(null);
  const [catalogue, setCatalogue] = useState<Catalogue | null>(null);
  const [quoteToken, setQuoteToken] = useState<string | null>(null);
  const [journeyState, setJourneyState] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [backStep, setBackStep] = useState<PreContractStep | null>(null);
  const submittedRef = useRef(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const applyingRef = useRef(false);
  const [applyError, setApplyError] = useState<string | null>(null);
  const editingRef = useRef(false);
  // Background saves (see OPTIMISTIC_STEPS): a FIFO chain so the server sees steps in order.
  const saveChainRef = useRef<Promise<void>>(Promise.resolve());
  const pendingSavesRef = useRef(0);
  const failedSaveRef = useRef(false);
  const [backgroundSaves, setBackgroundSaves] = useState(0);
  // Unsaved choices on the plan/router/extras screens, priced live in the summary.
  const [selection, setSelection] = useState<OrderSelection | null>(null);
  const updateSelection = useCallback((next: OrderSelection) => {
    setSelection((current) => ({ ...(current ?? {}), ...next }));
  }, []);

  // Which newer server behaviours are live (see journeyCapabilities).
  const [capabilities, setCapabilities] = useState<Set<string> | null>(null);
  useEffect(() => {
    let cancelled = false;
    void journeyCapabilities().then((caps) => { if (!cancelled) setCapabilities(caps); });
    return () => { cancelled = true; };
  }, []);
  const autoAddressTriedRef = useRef(false);
  const [addressConfirmedAutomatically, setAddressConfirmedAutomatically] = useState(false);

  // Don't let a customer close the tab while a background save is still in flight.
  useEffect(() => {
    if (backgroundSaves === 0) return;
    const warn = (e: BeforeUnloadEvent) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [backgroundSaves]);

  const activeStep = (backStep ?? session?.current_step ?? "address") as string;
  const inSelection = (PRE_CONTRACT_STEPS as readonly string[]).includes(activeStep);
  const postContractBilling = activeStep === "billing" && session?.status === "contract_accepted";
  const contractStep: string = journeyState?.journey?.current_step ?? "agreement";
  const displayStep = postContractBilling ? "billing" : inSelection ? activeStep : (journeyState ? contractStep : "contract");
  const viewedRef = useRef("");
  useEffect(() => {
    if (loading || error || !session || !token) return;
    const recordView = () => {
      const key = session.id + ":" + displayStep;
      if (viewedRef.current === key) return;
      void trackConversion(session, token, displayStep, viewedRef.current === "" && session.last_completed_step ? "resumed" : "view").then((sent) => {
        if (sent) viewedRef.current = key;
      });
    };
    recordView();
    window.addEventListener("occta:consent-change", recordView);
    return () => window.removeEventListener("occta:consent-change", recordView);
  }, [loading, error, session, token, displayStep]);

  // ── Load session + catalogue ───────────────────────────────────────────────
  const loadSession = useCallback(async () => {
    if (!token) return null;

    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        // First try may use the session primed while the plan cards were shown.
        const res = attempt === 0 ? await loadJourneySession(token) : await journey2.get(token);
        if (!res?.ok || !res.session) {
          setError(res?.error ?? "session_not_found");
          return null;
        }
        if (res.token && res.token !== token) {
          // An older link (earlier reminder email or original tab): continue on
          // the order's current link. The token change reloads the session.
          navigate(`/order/${encodeURIComponent(res.token)}${window.location.search}`, { replace: true });
          return null;
        }
        setError(null);
        setSession(res.session);
        return res.session;
      } catch {
        if (attempt === 0) {
          await wait(NETWORK_RETRY_DELAY_MS);
          continue;
        }
        setError("network_error");
        return null;
      }
    }
    return null;
  }, [token, navigate]);

  const loadQuoteJourney = useCallback(async (qt: string) => {
    for (let attempt = 0; attempt < 2; attempt += 1) {
      const { data, error: invokeError } = await supabase.functions.invoke("journey-state", { body: { token: qt, action: "get" } });
      if (!invokeError) {
        if ((data as any)?.ok) setJourneyState(data);
        return data as any;
      }
      if (attempt === 0) await wait(NETWORK_RETRY_DELAY_MS);
    }
    return null;
  }, []);

  const enterContractPhase = useCallback(async (s: Journey2Session) => {
    if (!token) return;
    try {
      const cached = quoteTokenStore.get(s.id);
      let qt = cached;
      if (!qt) {
        const prep = await journey2.prepareContract(token);
        if (!prep?.ok || !prep.quote_token) {
          setError(prep?.error ?? "contract_prepare_failed");
          return;
        }
        qt = prep.quote_token;
        quoteTokenStore.set(s.id, qt);
      }
      setQuoteToken(qt);
      const st = await loadQuoteJourney(qt);
      if (!st?.ok) {
        // A cached token can be stale after a session resume — re-prepare once.
        const prep = await journey2.prepareContract(token);
        if (prep?.quote_token) {
          quoteTokenStore.set(s.id, prep.quote_token);
          setQuoteToken(prep.quote_token);
          await loadQuoteJourney(prep.quote_token);
        }
      }
    } catch {
      setError("network_error");
    }
  }, [token, loadQuoteJourney]);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const [s, cat] = await Promise.all([
          loadSession(),
          loadJourneyCatalogue().then((r) => r?.catalogue ?? null).catch(() => null),
        ]);
        setCatalogue(cat);
        if (s) {
          const preContract = (PRE_CONTRACT_STEPS as readonly string[]).includes(s.current_step);
          const billingAfterAcceptance = s.current_step === "billing" && s.status === "contract_accepted";
          if (!preContract && !billingAfterAcceptance) {
            await enterContractPhase(s);
          }
        }
      } catch {
        setError("network_error");
      } finally {
        setLoading(false);
      }
    })();
  }, [loadSession, enterContractPhase]);

  /**
   * Transactional final submission. The order is only treated as placed once
   * the server has committed it, so completion is never shown optimistically.
   */
  const submitOrder = useCallback(async () => {
    if (!token || submittedRef.current) return;
    submittedRef.current = true;
    setSubmitting(true);
    setSubmitError(null);
    try {
      // ReviewStep already creates the canonical order through journey-submit-order.
      // At this point we only mirror that completed journey back to Journey 2.
      // Calling journey2-submit here would attempt a second order-commit path and
      // can show a false failure after the order has already been created.
      const res = await journey2.finalise(token);
      if (res?.ok && res.submitted) {
        if (session) void trackConversion(session, token, "complete", "submitted");
        navigate(`/order/${token}/complete`, { replace: true });
        return;
      }
      submittedRef.current = false;
      setSubmitError(
        res?.error
          ? `We couldn't open your confirmation yet (${res.error}). Your submitted order is safe — please try again.`
          : "We couldn't open your confirmation yet. Your submitted order is safe — please try again.",
      );
    } catch {
      submittedRef.current = false;
      setSubmitError("We couldn't reach our ordering service. Nothing has been charged — please try again.");
    } finally {
      setSubmitting(false);
    }
  }, [token, navigate, session]);

  useEffect(() => {
    const done = journeyState?.journey?.status === "completed" || journeyState?.journey?.current_step === "complete";
    if (done) void submitOrder();
  }, [journeyState?.journey?.status, journeyState?.journey?.current_step, submitOrder]);

  const refreshQuoteJourney = useCallback(async () => {
    if (quoteToken) await loadQuoteJourney(quoteToken);
  }, [quoteToken, loadQuoteJourney]);

  /**
   * Post-contract setup is deliberately two-phase: acceptance applies the
   * preferred start date and opens Direct Debit; after bank details are saved,
   * the same idempotent service creates the payment method and opens review.
   */
  const applyPostContract = useCallback(async (): Promise<boolean> => {
    if (!token || !quoteToken || applyingRef.current) return false;
    applyingRef.current = true;
    setApplyError(null);
    try {
      const res = await journey2.applyPostContract(token, quoteToken).catch(() => null);
      if (!res?.ok) {
        setApplyError(res?.message ?? "We couldn't move to the next step just now. Please try again.");
        return false;
      }
      await Promise.all([loadSession(), refreshQuoteJourney()]);
      return true;
    } finally {
      applyingRef.current = false;
    }
  }, [token, quoteToken, refreshQuoteJourney, loadSession]);

  const onContractAccepted = useCallback(() => {
    // Acceptance response already advances the server-side Journey 2 session
    // to billing. Mirror that state locally immediately so the DD screen renders
    // without another blocking network round-trip.
    setApplyError(null);
    setSession((current) => current ? {
      ...current,
      status: "contract_accepted",
      current_step: "billing",
    } : current);
    // Refresh quietly in the background to reconcile authoritative IDs/state.
    void loadSession();
    void refreshQuoteJourney();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [loadSession, refreshQuoteJourney]);

  // A resumed session can already be accepted but not yet applied.
  useEffect(() => {
    const step = journeyState?.journey?.current_step;
    if (!quoteToken || applyingRef.current || session?.current_step === "billing") return;
    if (journeyState?.journey?.contract_accepted_at && (step === "start_date" || step === "payment")) {
      void applyPostContract();
    }
  }, [journeyState?.journey?.current_step, journeyState?.journey?.contract_accepted_at, quoteToken, session?.current_step, applyPostContract]);

  const reportSaveFailure = (step: EditableStep, res: any) => {
    if (session) void trackConversion(session, token!, step, "save_error");
    toast({
      title: res?.error === "not_orderable_online" ? "We'll price this with you" : "Couldn't save that",
      description: res?.message ?? "Please check your answers and try again.",
      variant: "destructive",
    });
    if (res?.redirect) window.location.assign(res.redirect);
  };

  /** Continue without waiting: advance now, save in the background, in order. */
  const saveInBackground = (step: PreContractStep, payload: Record<string, unknown>) => {
    if (!token || !session) return;
    failedSaveRef.current = false;
    setBackStep(null);
    setSelection(null);
    setSession((current) => (current ? applySaveLocally(current, step, payload as Record<string, any>) : current));
    window.scrollTo({ top: 0, behavior: "smooth" });

    pendingSavesRef.current += 1;
    setBackgroundSaves(pendingSavesRef.current);
    saveChainRef.current = saveChainRef.current.then(async () => {
      if (failedSaveRef.current) return; // an earlier save failed; the customer is back on that screen
      try {
        const res = await journey2.saveStep(token, step, payload);
        if (!res?.ok || !res.session) {
          failedSaveRef.current = true;
          reportSaveFailure(step, res);
          setBackStep(step);
          await loadSession();
          return;
        }
        void trackConversion(res.session, token, step, "saved");
        // Only adopt the server's copy once the queue is drained, so an earlier
        // response never pulls the customer back from a screen they've moved on to.
        if (pendingSavesRef.current === 1) {
          setSession((current) => {
            const local = PRE_CONTRACT_STEPS.indexOf(current?.current_step as PreContractStep);
            const server = PRE_CONTRACT_STEPS.indexOf(res.session.current_step as PreContractStep);
            return local > server ? { ...res.session, current_step: current!.current_step } : res.session;
          });
        }
      } catch (e) {
        failedSaveRef.current = true;
        reportSaveFailure(step, { message: "We couldn't save that just now. Please check your connection and try again." });
        setBackStep(step);
        await loadSession();
      } finally {
        pendingSavesRef.current -= 1;
        setBackgroundSaves(pendingSavesRef.current);
      }
    });
  };

  // Skip re-confirming the address when the customer already picked it on the
  // homepage checker: save it straight away and open the plan screen. Only once
  // the live server accepts an address without contact details.
  useEffect(() => {
    if (!capabilities?.has("optional_address_contact") || !session || !token) return;
    if (autoAddressTriedRef.current || backStep || session.current_step !== "address" || session.service_address) return;
    const prefill = getAvailabilityPrefill();
    if (!prefill || prefill.postcode.trim().length < 5 || prefill.line1.trim().length < 3 || prefill.town.trim().length < 2) return;
    autoAddressTriedRef.current = true;
    setAddressConfirmedAutomatically(true);
    saveInBackground("address", {
      postcode: prefill.postcode.trim().toUpperCase(),
      address_line_1: prefill.line1.trim(),
      address_line_2: prefill.line2.trim() || null,
      town: prefill.town.trim(),
      county: prefill.county.trim() || null,
    });
  }, [capabilities, session, token, backStep]); // eslint-disable-line react-hooks/exhaustive-deps

  /** Resolves true when the step was saved (or queued to save in the background). */
  const save = async (step: EditableStep, payload: Record<string, unknown>): Promise<boolean> => {
    if (!token || saving) return false;
    if (!editingRef.current && OPTIMISTIC_STEPS.includes(step)) {
      saveInBackground(step as PreContractStep, payload);
      return true;
    }
    setSaving(true);
    try {
      // Blocking saves wait for any background saves so the server sees steps in order.
      await saveChainRef.current;
      if (failedSaveRef.current) return false;
      const res = await journey2.saveStep(token, step, payload);
      if (!res?.ok || !res.session) {
        reportSaveFailure(step, res);
        return false;
      }
      void trackConversion(res.session, token, step, "saved");
      setBackStep(null);
      setSelection(null);
      // Billing: stay on the Direct Debit form ("Saving securely…") until the
      // final review is ready, instead of flashing an interim screen.
      if (step !== "billing") setSession(res.session);
      // Editing after the contract was prepared invalidates it — regenerate so
      // the customer only ever signs a contract that matches their choices.
      if (editingRef.current) {
        editingRef.current = false;
        quoteTokenStore.clear(res.session.id);
        setQuoteToken(null);
        setJourneyState(null);
      }
      if (step === "billing") {
        // Bank details are collected only after signing. Apply them to the
        // shared journey, then move directly to final review.
        if (!(await applyPostContract())) setSession(res.session); // shows the retry message
      } else if (!(PRE_CONTRACT_STEPS as readonly string[]).includes(res.session.current_step)) {
        await enterContractPhase(res.session);
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
      return true;
    } catch (e) {
      if (session) void trackConversion(session, token, step, "save_error");
      toast({ title: "Network error", description: String((e as Error).message), variant: "destructive" });
      return false;
    } finally {
      setSaving(false);
    }
  };

  /**
   * The combined "Choose your plan" screen sends the same three saves the
   * separate screens did, strictly in order. Normally they all queue in the
   * background. When editing after the contract was prepared, the first save is
   * blocking (it discards the old contract); the rest only follow if it succeeded.
   */
  const saveChoices = async (saves: ChoiceSave[]) => {
    if (!token || saving || saves.length === 0) return;
    if (!editingRef.current) {
      for (const [step, payload] of saves) saveInBackground(step, payload);
      return;
    }
    const [[firstStep, firstPayload], ...rest] = saves;
    if (!(await save(firstStep, firstPayload))) return;
    for (const [step, payload] of rest) saveInBackground(step, payload);
  };

  /**
   * Pre-signature editing. Only offered while the contract has not been accepted —
   * after signing, changes are admin-only.
   */
  const startEdit = (step: PreContractStep) => {
    editingRef.current = true;
    setBackStep(step);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (loading) {
    return (
      <Layout>
        <OcctaLoader context="checkout" variant="page" label="Loading your order…" />
      </Layout>
    );
  }

  if (error || !session) {
    const expired = error === "session_expired";
    const networkError = error === "network_error";
    const title = expired ? "This order link has expired" : networkError ? "We couldn't load your order" : "Order not found";
    const message = expired
      ? "For security, order links expire after 30 days. Nothing has been charged. Start a fresh order and we'll re-check current availability and pricing before you continue."
      : networkError
        ? "We couldn't reach the ordering service just now. Nothing has been charged. Please try again — your existing order link has not been changed."
        : "We couldn't find this order link. Nothing has been charged. You can start a fresh order or call us and we'll help you finish it.";

    return (
      <Layout>
        <SEO title="Order help | OCCTA Limited" description="Resume or restart your OCCTA broadband order." canonical="/order" noIndex />
        <section className="mx-3 my-6 max-w-xl border-4 border-foreground px-5 py-8 text-center sm:mx-auto sm:my-10 sm:px-8 sm:py-12">
          <h1 className="font-display uppercase text-2xl mb-3">{title}</h1>
          <p className="text-sm text-muted-foreground mb-6">{message}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {networkError ? (
              <Button type="button" onClick={() => window.location.reload()} className="w-full">Try again</Button>
            ) : (
              <Button asChild className="w-full"><a href="/order">Start fresh order</a></Button>
            )}
            <Button asChild variant="outline" className="w-full"><a href="tel:08002606626">Call 0800 260 6626</a></Button>
          </div>
        </section>
      </Layout>
    );
  }



  return (
    <Layout>
      <SEO
        title="Complete your OCCTA order | OCCTA Limited"
        description="Your secure OCCTA order — review and accept clear contract terms, then set up Direct Debit before final submission."
        canonical="/order"
        noIndex
      />
      <section className="w-full px-3 py-4 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        <Journey2Progress current={displayStep} />
        <MobileOrderTotal session={session} catalogue={catalogue} selection={inSelection ? selection : null} />
        {session.test_session && (
          <p className="mb-4 border-2 border-foreground p-3 text-xs font-display uppercase tracking-widest">
            Test session — this order is marked internally as a test.
          </p>
        )}

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(300px,360px)] lg:gap-8">
          <div className="min-w-0" onInvalidCapture={() => { if (token) void trackConversion(session, token, displayStep, "validation_error"); }}>
            {inSelection && activeStep === "address" && (
              <AddressStep session={session} saving={saving} onSave={(p) => save("address", p)}
                contactOptional={!!capabilities?.has("optional_address_contact")} />
            )}
            {inSelection && CHOICE_STEPS.includes(activeStep) && catalogue && (
              <ChoosePlanStep catalogue={catalogue} session={session} saving={saving} addressConfirmedAutomatically={addressConfirmedAutomatically}
                onSave={(saves) => void saveChoices(saves)} onBack={() => setBackStep("address")} onSelectionChange={updateSelection} />
            )}
            {inSelection && activeStep === "details" && (
              <DetailsStep session={session} saving={saving}
                onSave={(p) => save("details", p)} onBack={() => setBackStep("plan")} />
            )}
            {inSelection && activeStep === "start_date" && (
              <StartDateStep session={session} saving={saving}
                onSave={(p) => save("start_date", p)} onBack={() => setBackStep("details")} />
            )}
            {postContractBilling && (
              <BillingStep session={session} saving={saving}
                onSave={(p) => save("billing", p)} />
            )}
            {inSelection && !catalogue && ["plan", "router", "extras"].includes(activeStep) && (
              <div className="border-4 border-foreground p-6">
                <p className="font-display uppercase text-lg mb-2">Prices are briefly unavailable</p>
                <p className="text-sm text-muted-foreground">
                  We only ever show exact prices. Please refresh, or call 0800 260 6626 and we'll complete your order with you.
                </p>
              </div>
            )}

            {!inSelection && !postContractBilling && !journeyState && (
              <div className="border-4 border-foreground p-6 text-center">
                <Loader2 className="w-5 h-5 animate-spin mx-auto mb-3" aria-hidden="true" />
                <p className="font-display uppercase text-lg mb-1">Preparing your contract</p>
                <p className="text-sm text-muted-foreground">
                  We're generating your Contract Summary and Contract Information. Nothing is agreed until you accept it.
                </p>
              </div>
            )}

            {!inSelection && !postContractBilling && journeyState?.ok && quoteToken && (
              <>
                {applyError && (
                  <div className="border-4 border-destructive p-4 mb-4">
                    <p className="font-display uppercase text-sm mb-2">We need one more moment</p>
                    <p className="text-sm text-muted-foreground mb-3">{applyError}</p>
                    <Button type="button" onClick={applyPostContract}>Try again</Button>
                  </div>
                )}
                {(contractStep === "quote" || contractStep === "agreement") && (
                  <AgreementStep
                    token={quoteToken}
                    quote={journeyState.quote}
                    onAccepted={onContractAccepted}
                    onEditStep={journeyState.journey?.contract_accepted_at ? undefined : startEdit}
                    dateOfBirth={session.customer_details?.date_of_birth ?? null}
                  />
                )}
                {(contractStep === "start_date" || contractStep === "payment") && !postContractBilling && (
                  <div className="border-4 border-foreground p-6 text-center">
                    <Loader2 className="w-5 h-5 animate-spin mx-auto mb-3" aria-hidden="true" />
                    <p className="font-display uppercase text-lg mb-1">Saving your accepted agreement</p>
                    <p className="text-sm text-muted-foreground">
                      Your contract is signed. We're opening the secure Direct Debit step now.
                    </p>
                  </div>
                )}
                {contractStep === "review" && (
                  <ReviewStep
                    token={quoteToken}
                    quote={journeyState.quote}
                    journey={journeyState.journey}
                    paymentMethod={journeyState.payment_method}
                    onSubmitted={() => { void submitOrder(); void refreshQuoteJourney(); }}
                    orderSummary={<OrderSummaryCard session={session} embedded />}
                  />
                )}
                {(contractStep === "complete" || journeyState.journey?.status === "completed") && (
                  submitError ? (
                    <div className="border-4 border-destructive p-6" role="alert">
                      <p className="font-display uppercase text-lg mb-2">We couldn't complete your order</p>
                      <p className="text-sm text-muted-foreground mb-4">{submitError}</p>
                      <Button onClick={submitOrder} className="font-display uppercase">Try again</Button>
                    </div>
                  ) : submitting ? (
                    <div className="border-4 border-foreground p-6 text-center">
                      <Loader2 className="w-5 h-5 animate-spin mx-auto mb-3" aria-hidden="true" />
                      <p className="font-display uppercase text-lg mb-1">Completing your order</p>
                      <p className="text-sm text-muted-foreground">Please don't close this page — nothing is taken today.</p>
                    </div>
                  ) : (
                    <CompletedStep
                      orderNumber={journeyState.submitted_order?.order_number ?? null}
                      token={quoteToken}
                      cancellationWindow={journeyState.cancellation_window}
                      onChanged={refreshQuoteJourney}
                    />
                  )
                )}
              </>
            )}

            <JourneyRecovery
              expiresAt={session.expires_at}
              token={token ?? null}
              canSaveEmail={!!capabilities?.has("save_contact") && inSelection && !session.customer_details?.email}
              onEmailSaved={(email) => setSession((current) => current ? { ...current, customer_details: { ...(current.customer_details ?? {}), email } as Journey2Session["customer_details"] } : current)}
            />
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  window.dispatchEvent(new CustomEvent("open-ai-chat"));
                  setTimeout(() => window.dispatchEvent(new CustomEvent("ai-chat-seed", {
                    detail: { message: "I'm placing an OCCTA order online. Can you explain this step?" },
                  })), 250);
                }}
                className="text-xs underline text-muted-foreground hover:text-foreground"
              >
                Stuck? Ask Ollie
              </button>
            </div>
          </div>

          <OrderSummaryCard session={session} catalogue={catalogue} selection={inSelection ? selection : null} />
        </div>
      </section>
    </Layout>
  );
}
