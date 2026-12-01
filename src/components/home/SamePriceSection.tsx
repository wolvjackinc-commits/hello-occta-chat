import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { CHARGED_PRICES } from "@/lib/pricing/chargedPrices";
import type { SpeedBucket } from "@/lib/pricing/fairPricing";

const BANDS: { id: SpeedBucket; label: string; speed: string }[] = [
  { id: "essential", label: "Essential", speed: "80Mbps" },
  { id: "superfast", label: "Superfast", speed: "330Mbps" },
  { id: "ultrafast", label: "Ultrafast", speed: "550Mbps" },
  { id: "gigabit", label: "Gigabit", speed: "1000Mbps" },
];

const MONTHS = Array.from({ length: 24 }, (_, i) => i + 1);

/**
 * Price Lock 24, shown rather than told: pick a speed, drag through the 24
 * months, and the price never moves. Prices are the charged catalogue prices.
 */
export default function SamePriceSection() {
  const navigate = useNavigate();
  const [band, setBand] = useState<SpeedBucket>("essential");
  const [month, setMonth] = useState(1);
  const price = CHARGED_PRICES[band].lock24.toFixed(2);

  const checkAddress = () => {
    const input = document.getElementById("hero-postcode") as HTMLInputElement | null;
    if (!input) {
      navigate("/order");
      return;
    }
    input.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => input.focus({ preventScroll: true }), 350);
  };

  return (
    <section aria-labelledby="same-price-heading" className="border-b-4 border-black bg-primary text-black">
      <div className="container mx-auto px-4 py-20 sm:px-6 md:px-12 md:py-28" style={{ maxWidth: 1440 }}>
        <h2
          id="same-price-heading"
          className="font-display text-[2.75rem] uppercase leading-[0.92] sm:text-6xl lg:text-[5.5rem] [text-wrap:balance]"
        >
          Month 1 or <span className="whitespace-nowrap">month 24.</span> Same price.
        </h2>
        <p className="mt-5 max-w-[640px] text-lg leading-relaxed md:text-xl">
          Pick a speed, then drag through your contract. On Price Lock 24 the number doesn't move. That's the whole point.
        </p>

        <div role="group" aria-label="Speed" className="mt-9 flex flex-wrap gap-2.5">
          {BANDS.map((b) => {
            const on = b.id === band;
            return (
              <button
                key={b.id}
                type="button"
                aria-pressed={on}
                onClick={() => setBand(b.id)}
                className={cn(
                  "border-[3px] border-black px-4 py-3 font-display text-xl uppercase leading-none transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-black/40 sm:text-2xl",
                  on ? "bg-black text-primary" : "bg-transparent hover:bg-black/10",
                )}
              >
                {b.label}, up to {b.speed}
              </button>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <p className="font-display text-4xl uppercase leading-[0.9] md:text-6xl">Month {month} of 24</p>
          <p className="font-display text-[5.5rem] leading-[0.8] sm:text-[8rem] lg:text-[11rem]">
            £{price}
            <span className="ml-2 text-[0.3em]">/mo</span>
          </p>
        </div>

        <div aria-hidden="true" className="mt-8 flex h-24 gap-1 md:h-28 md:gap-1.5">
          {MONTHS.map((m) => (
            <span key={m} className={cn("flex-1 transition-colors duration-150", m <= month ? "bg-black" : "bg-black/15")} />
          ))}
        </div>

        <label htmlFor="same-price-month" className="mt-6 block text-sm font-semibold">
          Drag through your contract
        </label>
        <input
          id="same-price-month"
          type="range"
          min={1}
          max={24}
          step={1}
          value={month}
          onChange={(event) => setMonth(Number(event.target.value))}
          aria-valuetext={`Month ${month} of 24: £${price} a month`}
          className="mt-3 h-8 w-full cursor-pointer accent-black"
        />
        <div className="mt-1 flex justify-between text-sm font-semibold">
          <span>Month 1</span>
          <span>Month 24</span>
        </div>

        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
          <button
            type="button"
            onClick={checkAddress}
            className="inline-flex h-14 items-center justify-center gap-3 self-start border-[3px] border-black bg-black px-6 font-display text-2xl uppercase leading-none text-primary shadow-[6px_6px_0_#FFFFFF] transition-transform hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
          >
            Check my address
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
          <p className="max-w-[560px] text-sm leading-relaxed">
            Price Lock 24 monthly prices, including VAT. Your exact plans and price are confirmed for your address in your Contract Summary before you order.
          </p>
        </div>
      </div>
    </section>
  );
}
