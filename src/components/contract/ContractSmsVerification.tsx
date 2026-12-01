import { useCallback, useEffect, useRef, useState } from "react";
import { OTPInput, REGEXP_ONLY_DIGITS } from "input-otp";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Loader2, Check } from "lucide-react";
import Ollie, { type OllieMood } from "@/components/brand/Ollie";
import { cn } from "@/lib/utils";

/**
 * One digit of the code, lit like a router light: grey while empty, amber once
 * typed, green when the code is accepted.
 */
function CodeBox({ char, active, caret, state }: {
  char: string | null;
  active: boolean;
  caret: boolean;
  state: "typing" | "error" | "verified";
}) {
  const verified = state === "verified";
  return (
    <div
      className={cn(
        "relative flex h-14 w-11 items-center justify-center border-[3px] font-display text-3xl leading-none transition-colors duration-150 sm:h-16 sm:w-12",
        verified
          ? "border-success bg-success text-success-foreground"
          : char
            ? "border-warning bg-warning text-warning-foreground"
            : state === "error"
              ? "border-destructive bg-background"
              : active
                ? "border-foreground bg-background"
                : "border-foreground/35 bg-background",
      )}
    >
      {verified ? <Check className="h-6 w-6" aria-hidden="true" /> : char}
      {caret && !char && <span className="h-7 w-0.5 animate-pulse bg-foreground" aria-hidden="true" />}
    </div>
  );
}

const MESSAGES: Record<string, string> = {
  incorrect_code: "The verification code is incorrect.",
  expired: "The verification code has expired. Please request another code.",
  too_soon: "Please wait before requesting another code.",
  send_limit_reached: "You have requested too many codes. Please try again later.",
  attempts_exceeded: "Too many attempts. Please request a new code.",
  invalid_mobile: "We don't have a valid UK mobile number for this order. Please go back and update your details.",
  mobile_changed: "Your mobile number has changed. Please request a new code.",
  provider_unavailable: "We could not send the code at the moment. Please try again.",
  already_signed: "This agreement has already been signed.",
};

function friendly(code?: string | null) {
  if (!code) return "Something went wrong. Please try again.";
  return MESSAGES[code] ?? "Something went wrong. Please try again.";
}

/**
 * Edge functions answer with non-2xx statuses for handled errors, which makes
 * supabase-js return an error with the body on `context`. Read it so the
 * customer sees the real reason instead of a generic failure.
 */
async function readError(fnErr: unknown, data: Record<string, unknown> | null) {
  if (data?.error) return data as Record<string, unknown>;
  const ctx = (fnErr as { context?: Response } | null)?.context;
  if (ctx && typeof ctx.json === "function") {
    try { return (await ctx.json()) as Record<string, unknown>; } catch { /* ignore */ }
  }
  return null;
}

/**
 * Mobile OTP verification shown immediately before the electronic signature.
 * Used by both Customer Journey 1 and Customer Journey 2.0 (shared signing step).
 */
export default function ContractSmsVerification({
  token,
  onVerifiedChange,
  onMaskedChange,
  onChangeNumber,
}: {
  token: string;
  onVerifiedChange: (verified: boolean) => void;
  onMaskedChange?: (masked: string | null) => void;
  onChangeNumber?: () => void;
}) {
  const [loading, setLoading] = useState(true);
  const [required, setRequired] = useState(true);
  const [phoneMasked, setPhoneMasked] = useState<string | null>(null);
  const [challengeId, setChallengeId] = useState<string | null>(null);
  const [verified, setVerified] = useState(false);
  const [code, setCode] = useState("");
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [resendIn, setResendIn] = useState(0);
  const [expiresIn, setExpiresIn] = useState(0);
  const [wrongCode, setWrongCode] = useState(false);
  const [codeFocused, setCodeFocused] = useState(false);
  const inFlight = useRef(false);
  const shakeTimer = useRef<number>();

  useEffect(() => () => window.clearTimeout(shakeTimer.current), []);

  useEffect(() => { onMaskedChange?.(phoneMasked); }, [phoneMasked, onMaskedChange]);

  const setVerifiedState = useCallback((v: boolean) => {
    setVerified(v);
    onVerifiedChange(v);
  }, [onVerifiedChange]);

  // Load status (survives a page refresh mid-verification).
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data, error: fnErr } = await supabase.functions.invoke("send-contract-otp", {
        body: { token, action: "status" },
      });
      if (cancelled) return;
      const d = data as Record<string, unknown> | null;
      if (fnErr || !d || d.error) {
        const body = await readError(fnErr, d);
        setError(friendly((body?.error as string) ?? null));
      } else {
        setRequired(d.required !== false);
        setPhoneMasked((d.phone_masked as string) ?? null);
        setChallengeId((d.challenge_id as string) ?? null);
        setResendIn(Number(d.resend_in ?? 0));
        setExpiresIn(Number(d.expires_in ?? 0));
        if (d.verified === true) setVerifiedState(true);
      }
      setLoading(false);
    })();
    return () => { cancelled = true; };
  }, [token, setVerifiedState]);

  // Countdowns
  useEffect(() => {
    if (resendIn <= 0 && expiresIn <= 0) return;
    const t = setInterval(() => {
      setResendIn((s) => (s > 0 ? s - 1 : 0));
      setExpiresIn((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, [resendIn, expiresIn]);

  const send = async () => {
    if (inFlight.current || sending || verified || resendIn > 0) return;
    inFlight.current = true;
    setSending(true); setError(null); setNotice(null);
    try {
      // A failed send creates no code server-side, so a cold start or a provider
      // blip is retried quietly before the customer sees an error.
      let d: Record<string, unknown> | null = null;
      let body: Record<string, unknown> | null = null;
      for (let attempt = 0; attempt < 3; attempt += 1) {
        if (attempt > 0) await new Promise((r) => setTimeout(r, 1200 * attempt));
        const { data, error: fnErr } = await supabase.functions.invoke("send-contract-otp", {
          body: { token, action: "send" },
        });
        d = data as Record<string, unknown> | null;
        body = fnErr || !d || d.error ? ((await readError(fnErr, d)) ?? { error: null }) : null;
        if (!body) break;
        const code = (body.error as string | undefined) ?? null;
        if (code && code !== "provider_unavailable" && code !== "send_failed") break; // limits, invalid number: don't retry
      }
      if (body) {
        setError(friendly((body.error as string) ?? null));
        if (Number(body.retry_after ?? 0) > 0) setResendIn(Number(body.retry_after));
        return;
      }
      if (!d) return; // unreachable: a missing body is treated as an error above
      if (d.already_verified === true) { setVerifiedState(true); return; }
      setChallengeId((d.challenge_id as string) ?? null);
      setPhoneMasked((d.phone_masked as string) ?? phoneMasked);
      setExpiresIn(Number(d.expires_in ?? 600));
      setResendIn(Number(d.resend_in ?? 60));
      setNotice(d.resent === true ? "We have resent your verification code." : `Enter the six-digit code sent to ${(d.phone_masked as string) ?? "your mobile"}.`);
    } catch {
      setError(friendly("provider_unavailable"));
    } finally {
      setSending(false);
      inFlight.current = false;
    }
  };

  // Called by the Verify button, and automatically once the sixth digit is in.
  const verify = async (passcode: string = code) => {
    if (inFlight.current || verifying || verified || !challengeId || passcode.length !== 6) return;
    inFlight.current = true;
    setVerifying(true); setError(null); setNotice(null); setWrongCode(false);
    try {
      const { data, error: fnErr } = await supabase.functions.invoke("verify-contract-otp", {
        body: { token, challenge_id: challengeId, passcode },
      });
      const d = data as Record<string, unknown> | null;
      if (fnErr || !d || d.error) {
        const body = await readError(fnErr, d);
        const reason = (body?.error as string) ?? null;
        setError(friendly(reason));
        if (reason === "incorrect_code") {
          // Shake the boxes and clear them so the customer can type it again.
          setCode("");
          setWrongCode(true);
          window.clearTimeout(shakeTimer.current);
          shakeTimer.current = window.setTimeout(() => setWrongCode(false), 450);
        }
        return;
      }
      setCode("");
      setVerifiedState(true);
      setNotice("Mobile number verified.");
    } catch {
      setError(friendly("provider_unavailable"));
    } finally {
      setVerifying(false);
      inFlight.current = false;
    }
  };

  if (loading) {
    return (
      <div className="border-2 border-foreground/30 p-4 text-sm text-muted-foreground flex items-center gap-2">
        <Loader2 className="w-4 h-4 animate-spin" /> Checking mobile verification…
      </div>
    );
  }

  if (!required) {
    return (
      <div className="border-2 border-dashed border-foreground/40 p-4 text-xs text-muted-foreground">
        Mobile verification is temporarily unavailable. You can continue to sign your agreement.
      </div>
    );
  }

  // Ollie watches the code go in, and cheers when it's accepted.
  const ollieMood: OllieMood = verified
    ? "happy"
    : wrongCode
      ? "deadpan"
      : codeFocused || code.length > 0
        ? "down"
        : "idle";

  return (
    <div className="border-2 border-foreground p-4 space-y-3">
      <div className="flex items-center gap-3">
        <Ollie mood={ollieMood} size={44} decorative />
        <div>
          <p className="font-display uppercase text-sm">Verify your mobile number</p>
          <p className="text-xs text-muted-foreground">
            {verified
              ? `Mobile number verified (${phoneMasked ?? ""}).`
              : `We will text a six-digit code to ${phoneMasked ?? "your mobile"}.`}
          </p>
        </div>
      </div>

      {verified ? (
        <div className="flex items-center gap-2" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => (
            <CodeBox key={i} char={null} active={false} caret={false} state="verified" />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {!challengeId ? (
            <Button type="button" variant="secondary" className="font-display uppercase" onClick={send} disabled={sending}>
              {sending ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Sending…</> : "Send verification code"}
            </Button>
          ) : (
            <div className="space-y-3">
              <div className="flex flex-wrap items-end gap-3">
                <div>
                  <Label htmlFor="otp-code">Six-digit code</Label>
                  <OTPInput
                    id="otp-code"
                    maxLength={6}
                    value={code}
                    onChange={(value) => setCode(value.replace(/\D/g, "").slice(0, 6))}
                    onComplete={(value: string) => { void verify(value); }}
                    onFocus={() => setCodeFocused(true)}
                    onBlur={() => setCodeFocused(false)}
                    pattern={REGEXP_ONLY_DIGITS}
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    aria-describedby="otp-help"
                    disabled={verifying}
                    containerClassName={cn("mt-1.5 flex items-center gap-2", wrongCode && "otp-shake")}
                    render={({ slots }) => (
                      <>
                        {slots.map((slot, i) => (
                          <CodeBox
                            key={i}
                            char={slot.char}
                            active={slot.isActive}
                            caret={slot.hasFakeCaret}
                            state={wrongCode ? "error" : "typing"}
                          />
                        ))}
                      </>
                    )}
                  />
                </div>
                <Button type="button" className="font-display uppercase" onClick={() => { void verify(); }} disabled={verifying || code.length !== 6}>
                  {verifying ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Verifying…</> : "Verify code"}
                </Button>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <button
                  type="button"
                  onClick={send}
                  disabled={sending || resendIn > 0}
                  className="underline disabled:no-underline disabled:text-muted-foreground"
                >
                  {resendIn > 0 ? `Resend code (${resendIn}s)` : "Resend code"}
                </button>
                {expiresIn > 0 && (
                  <span className="text-muted-foreground">
                    Code expires in {Math.floor(expiresIn / 60)}:{String(expiresIn % 60).padStart(2, "0")}
                  </span>
                )}
                {expiresIn === 0 && <span className="text-muted-foreground">Your code has expired — request another.</span>}
              </div>
            </div>
          )}
        </div>
      )}

      <p id="otp-help" className="text-[11px] text-muted-foreground" aria-live="polite">
        {error ?? notice ?? "We verify the mobile number from your order details before you sign."}
      </p>

      {onChangeNumber && !verified && (
        <button type="button" onClick={onChangeNumber} className="text-xs underline text-muted-foreground">
          Change mobile number
        </button>
      )}
    </div>
  );
}