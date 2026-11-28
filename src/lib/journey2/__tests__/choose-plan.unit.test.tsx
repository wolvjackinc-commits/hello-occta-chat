import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import type { Catalogue, Journey2Session } from "../client";
import ChoosePlanStep from "@/pages/order/steps/ChoosePlanStep";

vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke: vi.fn() } } }));

const session = {
  id: "s", current_step: "plan", service_address: null, customer_details: null, price_snapshot: null,
  speed_bucket: null, plan_term: null, router_option: null, selected_addons: [],
} as unknown as Journey2Session;

const catalogue: Catalogue = {
  pricing_version: "t", customer_type: "residential", setup: { option: "setup", label: "Setup", one_off: 0 },
  plans: [{ speed_bucket: "essential", label: "Essential", terms: {
    price_lock_24: { monthly_incl_vat: 30, monthly_ex_vat: 25, vat_amount: 5 },
    flex_30: { monthly_incl_vat: 35, monthly_ex_vat: 29.17, vat_amount: 5.83 },
  } }],
  routers: [
    { key: "own_none", option: "own", payment_type: "none", label: "Own", monthly: 0, one_off: 0 },
    { key: "standard_monthly", option: "standard", payment_type: "monthly", label: "WiFi 6", monthly: 4.99, one_off: 0 },
    { key: "standard_one_off", option: "standard", payment_type: "one_off", label: "WiFi 6", monthly: 0, one_off: 59.99 },
  ],
  extras: [{ id: "digital_voice", label: "Digital Voice", monthly: 5 }],
};

describe("V2 choose-your-plan screen", () => {
  it("defaults to no contract and saves plan, router and extras in order", () => {
    const save = vi.fn();
    render(<ChoosePlanStep catalogue={catalogue} session={session} saving={false} onSave={save} onBack={vi.fn()} />);
    expect(within(screen.getByRole("group", { name: "Speed" })).getByText("£35.00")).toBeVisible();
    expect(screen.queryByText("£4.99/month")).not.toBeInTheDocument(); // no monthly router on no-contract
    fireEvent.click(screen.getByText("Continue to your details"));
    expect(save).toHaveBeenCalledWith([
      ["plan", { speed_bucket: "essential", plan_term: "flex_30" }],
      ["router", { router_option: "own", router_payment_type: "none" }],
      ["extras", { addons: [], digital_voice_acknowledged: undefined }],
    ]);
  });

  it("offers the monthly router only once the 24-month contract is picked", () => {
    const save = vi.fn();
    const { container } = render(<ChoosePlanStep catalogue={catalogue} session={session} saving={false} onSave={save} onBack={vi.fn()} />);
    const terms = container.querySelectorAll<HTMLInputElement>('input[name="j2-term"]');
    fireEvent.click(terms[1]); // price_lock_24
    fireEvent.click(screen.getByText("OCCTA WiFi 6 router"));
    fireEvent.click(screen.getByText("Continue to your details"));
    expect(save).toHaveBeenCalledWith(expect.arrayContaining([
      ["plan", { speed_bucket: "essential", plan_term: "price_lock_24" }],
      ["router", { router_option: "standard", router_payment_type: "monthly" }],
    ]));
  });

  it("never skips the Digital Voice acknowledgement", () => {
    const save = vi.fn();
    render(<ChoosePlanStep catalogue={catalogue} session={session} saving={false} onSave={save} onBack={vi.fn()} />);
    fireEvent.click(screen.getByText("Digital Voice"));
    fireEvent.click(screen.getByText("Continue to your details"));
    expect(save).not.toHaveBeenCalled();
    expect(screen.getByRole("alert")).toHaveTextContent("emergency calls");
    fireEvent.click(screen.getByLabelText("I've read and understood how Digital Voice and emergency calls work."));
    fireEvent.click(screen.getByText("Continue to your details"));
    expect(save).toHaveBeenCalledWith(expect.arrayContaining([
      ["extras", { addons: ["digital_voice"], digital_voice_acknowledged: true }],
    ]));
  });
});
