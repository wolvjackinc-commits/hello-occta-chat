import { useState, type FocusEvent, type ReactNode } from "react";
import Ollie, { type OllieMood } from "./Ollie";

type Watching = "bank" | "name" | null;

function watchKind(target: EventTarget | null): Watching {
  const kind = (target as HTMLElement | null)?.closest?.("[data-ollie-watch]")?.getAttribute("data-ollie-watch");
  return kind === "bank" || kind === "name" ? kind : null;
}

/**
 * Wraps the Direct Debit fields. Ollie shuts his eyes while the sort code and
 * account number go in. Mark those inputs data-ollie-watch="bank" and the
 * account holder's name data-ollie-watch="name". Purely cosmetic: it reads
 * nothing from the fields.
 */
export default function OllieBankWatch({ children, className }: { children: ReactNode; className?: string }) {
  const [watching, setWatching] = useState<Watching>(null);

  const onFocus = (event: FocusEvent<HTMLDivElement>) => setWatching(watchKind(event.target));
  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setWatching(null);
  };

  const mood: OllieMood = watching === "bank" ? "away" : watching === "name" ? "down" : "idle";
  const line =
    watching === "bank"
      ? "Not looking. Promise."
      : watching === "name"
        ? "Name exactly as your bank has it, please."
        : "Bank details next. I'll shut my eyes while you type them.";

  return (
    <div onFocus={onFocus} onBlur={onBlur} className={className}>
      <div className="mb-4 flex items-center gap-3">
        <Ollie mood={mood} size={48} decorative />
        <p className="text-sm font-medium">{line}</p>
      </div>
      {children}
    </div>
  );
}
