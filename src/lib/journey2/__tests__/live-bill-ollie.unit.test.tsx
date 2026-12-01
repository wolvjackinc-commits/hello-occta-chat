import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import type { Catalogue, Journey2Session } from "../client";
import { selectionLines, selectionTotals } from "../selection";
import { quipFor, STARTER_QUIP } from "@/pages/order/steps/liveBill";
import OrderSummaryCard from "@/pages/order/steps/OrderSummaryCard";
import { askOllie, takeOllieQuestion } from "@/lib/chat/askOllie";
import OllieBankWatch from "@/components/brand/OllieBankWatch";
import SamePriceSection from "@/components/home/SamePriceSection";
import OllieHeroPanel from "@/components/home/OllieHeroPanel";
import { CHARGED_PRICES } from "@/lib/pricing/chargedPrices";

const session = {
  id: "test", current_step: "plan", service_address: null, customer_details: null, price_snapshot: null,
  speed_bucket: "superfast", plan_term: "price_lock_24", router_option: null, selected_addons: [],
} as unknown as Journey2Session;

const catalogue: Catalogue = {
  pricing_version: "test", customer_type: "residential", setup: { option: "remote", label: "Remote", one_off: 0 },
  plans: [
    { speed_bucket: "superfast", label: "Superfast Fibre", terms: { price_lock_24: { monthly_incl_vat: 43.99, monthly_ex_vat: 36.66, vat_amount: 7.33 } } },
    { speed_bucket: "ultrafast", label: "Ultrafast Fibre", terms: { price_lock_24: { monthly_incl_vat: 51.99, monthly_ex_vat: 43.33, vat_amount: 8.66 } } },
  ],
  routers: [
    { key: "own_none", option: "own", payment_type: "none", label: "Your own router", monthly: 0, one_off: 0 },
    { key: "standard_monthly", option: "standard", payment_type: "monthly", label: "WiFi 6 router", monthly: 4.99, one_off: 0 },
  ],
  extras: [
    { id: "static_ip", label: "Static IP", monthly: 5 },
    { id: "digital_voice", label: "Digital Voice", monthly: 4.95 },
  ],
};

beforeEach(() => { localStorage.clear(); sessionStorage.clear(); takeOllieQuestion(); });
afterEach(() => { vi.useRealTimers(); });

describe("live bill lines", () => {
  it("lists plan, router and extras that add up to the live monthly total", () => {
    const selection = {
      speed_bucket: "ultrafast" as const,
      router: { option: "standard" as const, payment_type: "monthly" as const },
      addons: ["static_ip" as const, "digital_voice" as const],
    };
    const lines = selectionLines(catalogue, session, selection)!;
    expect(lines.map((l) => l.label)).toEqual(["Ultrafast Fibre, Price Lock 24", "WiFi 6 router", "Static IP", "Digital Voice"]);
    const sum = Math.round(lines.reduce((s, l) => s + l.monthly, 0) * 100) / 100;
    expect(sum).toBe(selectionTotals(catalogue, session, selection)!.monthly);
  });

  it("returns nothing when the catalogue can't price the selection", () => {
    expect(selectionLines(null, session, null)).toBeNull();
    expect(selectionLines(catalogue, session, { speed_bucket: "gigabit" })).toBeNull();
  });

  it("shows the lines, the change tag and Ollie in the summary as choices change", () => {
    vi.useFakeTimers();
    const { rerender } = render(<OrderSummaryCard session={session} catalogue={catalogue} selection={{ speed_bucket: "superfast" }} />);
    expect(screen.getByText(STARTER_QUIP)).toBeInTheDocument();
    rerender(<OrderSummaryCard session={session} catalogue={catalogue} selection={{ speed_bucket: "superfast", addons: ["static_ip"] }} />);
    expect(screen.getByText("Static IP")).toBeInTheDocument();
    expect(screen.getByText("+£5.00")).toBeInTheDocument();
    expect(screen.getByText("Static IP. Look at you, running servers.")).toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(2100); });
    expect(screen.queryByText("+£5.00")).not.toBeInTheDocument();
  });
});

describe("Ollie's one-liners", () => {
  it("talks about whatever just changed", () => {
    expect(quipFor({ speed_bucket: "superfast" }, { speed_bucket: "gigabit" })).toMatch(/^Gigabit/);
    expect(quipFor({ plan_term: "price_lock_24" }, { plan_term: "flex_30" })).toMatch(/^Flex 30/);
    expect(quipFor({ router: null }, { router: { option: "own", payment_type: "none" } })).toMatch(/Free/);
    expect(quipFor({ addons: [] }, { addons: ["digital_voice"] })).toMatch(/home phone/);
    expect(quipFor({ addons: ["static_ip"] }, { addons: [] })).toMatch(/lighter/);
  });

  it("stays quiet when nothing changed", () => {
    const same = { speed_bucket: "superfast" as const };
    expect(quipFor(same, same)).toBeNull();
    expect(quipFor({ speed_bucket: "superfast" }, { speed_bucket: "superfast" })).toBeNull();
  });
});

describe("asking Ollie from the homepage", () => {
  it("opens the chat and hands it the question exactly once", () => {
    const opened = vi.fn();
    window.addEventListener("open-ai-chat", opened);
    expect(askOllie("  Will my bill   go up?  ")).toBe(true);
    expect(opened).toHaveBeenCalledTimes(1);
    expect(takeOllieQuestion()).toBe("Will my bill go up?");
    expect(takeOllieQuestion()).toBeNull();
    window.removeEventListener("open-ai-chat", opened);
  });

  it("ignores an empty question", () => {
    expect(askOllie("   ")).toBe(false);
    expect(takeOllieQuestion()).toBeNull();
  });

  it("sends a suggested question from the hero panel", () => {
    render(<OllieHeroPanel watchingPostcode={false} />);
    fireEvent.click(screen.getByRole("button", { name: "Can I use my own router?" }));
    expect(takeOllieQuestion()).toBe("Can I use my own router?");
    expect(screen.getByRole("status")).toHaveTextContent(/opened the chat/);
  });

  it("peeks at the postcode box while it's in use", () => {
    render(<OllieHeroPanel watchingPostcode />);
    expect(screen.getByRole("status")).toHaveTextContent(/a postcode/);
    expect(document.querySelector("[data-ollie-mood]")?.getAttribute("data-ollie-mood")).toMatch(/left|up/);
  });
});

describe("Ollie on the Direct Debit form", () => {
  it("shuts his eyes while bank details are typed", () => {
    render(
      <OllieBankWatch>
        <label htmlFor="name">Name</label>
        <input id="name" data-ollie-watch="name" />
        <label htmlFor="sort">Sort code</label>
        <input id="sort" data-ollie-watch="bank" />
      </OllieBankWatch>,
    );
    const mood = () => document.querySelector("[data-ollie-mood]")?.getAttribute("data-ollie-mood");
    expect(mood()).toBe("idle");
    fireEvent.focus(screen.getByLabelText("Sort code"));
    expect(mood()).toBe("away");
    expect(screen.getByText("Not looking. Promise.")).toBeInTheDocument();
    fireEvent.focus(screen.getByLabelText("Name"));
    expect(mood()).toBe("down");
  });
});

describe("same price section", () => {
  it("shows the charged Price Lock 24 price, unchanged across the 24 months", () => {
    render(<MemoryRouter><SamePriceSection /></MemoryRouter>);
    const essential = `£${CHARGED_PRICES.essential.lock24.toFixed(2)}`;
    expect(screen.getByText(essential)).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Drag through your contract"), { target: { value: "24" } });
    expect(screen.getByText("Month 24 of 24")).toBeInTheDocument();
    expect(screen.getByText(essential)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Gigabit/ }));
    expect(screen.getByText(`£${CHARGED_PRICES.gigabit.lock24.toFixed(2)}`)).toBeInTheDocument();
  });
});
