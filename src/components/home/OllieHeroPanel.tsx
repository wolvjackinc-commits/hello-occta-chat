import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import Ollie, { type OllieMood } from "@/components/brand/Ollie";
import { askOllie } from "@/lib/chat/askOllie";

const SUGGESTIONS = [
  "Will my bill go up in April?",
  "Can I use my own router?",
  "How fast is fast enough?",
];

const GREETING = "Hello. I'm Ollie. Ask me anything about broadband, bills or routers. I'm unreasonably keen.";
const PEEKING = "Ooh, a postcode. I'll check what your street can actually do.";
const ASKED = "Good question. I've opened the chat, the answer's on its way.";

function useWideScreen() {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => setWide(query.matches);
    update();
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);
  return wide;
}

/**
 * Ollie on the homepage's first screen: he peeks at the postcode box while it's
 * in use, and anything typed here opens the real chat with the question asked.
 */
export default function OllieHeroPanel({ watchingPostcode }: { watchingPostcode: boolean }) {
  const wide = useWideScreen();
  const [question, setQuestion] = useState("");
  const [bubble, setBubble] = useState({ text: GREETING, key: 0 });
  const [talking, setTalking] = useState(false);
  const [askFocused, setAskFocused] = useState(false);
  const talkTimer = useRef<number>();

  useEffect(() => () => window.clearTimeout(talkTimer.current), []);

  useEffect(() => {
    if (watchingPostcode) setBubble((b) => (b.text === PEEKING ? b : { text: PEEKING, key: b.key + 1 }));
  }, [watchingPostcode]);

  const ask = (text: string) => {
    if (!askOllie(text)) return;
    setQuestion("");
    setBubble((b) => ({ text: ASKED, key: b.key + 1 }));
    setTalking(true);
    window.clearTimeout(talkTimer.current);
    talkTimer.current = window.setTimeout(() => setTalking(false), 2400);
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    ask(question);
  };

  const mood: OllieMood = talking
    ? "talk"
    : askFocused
      ? "down"
      : watchingPostcode
        ? wide ? "left" : "up"
        : "idle";

  return (
    <div className="relative">
      <div className="flex flex-row-reverse items-end gap-4 lg:flex-col lg:items-start lg:gap-7">
        <p
          key={bubble.key}
          role="status"
          className="min-w-0 flex-1 animate-in fade-in slide-in-from-bottom-2 duration-300 bg-white p-4 text-[15px] font-medium leading-relaxed text-black shadow-[6px_6px_0_hsl(54_100%_50%)] sm:p-5 sm:text-[17px] lg:flex-none lg:shadow-[8px_8px_0_hsl(54_100%_50%)]"
        >
          {bubble.text}
        </p>
        <Ollie mood={mood} size={wide ? 168 : 96} shadowColor="#FFFFFF" />
      </div>

      <form onSubmit={onSubmit} className="mt-7">
        <label htmlFor="ask-ollie" className="mb-2 block text-sm font-semibold text-white">
          Ask Ollie anything
        </label>
        <div className="flex">
          <input
            id="ask-ollie"
            type="text"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            onFocus={() => setAskFocused(true)}
            onBlur={() => setAskFocused(false)}
            placeholder="Will my bill go up in April?"
            maxLength={500}
            autoComplete="off"
            enterKeyHint="send"
            className="h-14 min-w-0 flex-1 rounded-none border-[3px] border-r-0 border-white bg-black px-4 text-base text-white placeholder:text-white/55 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary"
          />
          <button
            type="submit"
            aria-label="Ask Ollie"
            className="flex h-14 w-14 shrink-0 items-center justify-center bg-primary text-black transition-transform hover:-translate-y-0.5 active:translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
          >
            <ArrowRight className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {SUGGESTIONS.map((text) => (
            <button
              key={text}
              type="button"
              onClick={() => ask(text)}
              className="border-2 border-white/60 px-3 py-2 text-left text-sm font-medium text-white transition-colors hover:border-primary hover:bg-primary hover:text-black focus:outline-none focus-visible:ring-4 focus-visible:ring-primary"
            >
              {text}
            </button>
          ))}
        </div>
      </form>
    </div>
  );
}
