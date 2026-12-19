import { Link } from "react-router-dom";
import LegalPage from "./LegalPage";
import { CHARGED_PRICES } from "@/lib/pricing/chargedPrices";

/**
 * Plan and offer terms (V2). Public summary of the two residential plans and
 * the offers that can appear on them. Prices come from CHARGED_PRICES so this
 * page never shows a different headline from the rest of the site.
 *
 * The binding terms stay the Contract Information & Customer Agreement
 * (/terms, contract version 2026.10.1) and each customer's Contract Summary.
 * Offer wording here must match supabase/functions/_shared/promoTerms.ts,
 * which is what the Contract Summary and billing use.
 */
export const PLAN_TERMS_VERSION = "PLAN-2026.12.1";

const BANDS = [
  { key: "essential", name: "Essential Fibre", speed: "up to 80Mbps" },
  { key: "superfast", name: "Superfast Fibre", speed: "up to 330Mbps" },
  { key: "ultrafast", name: "Ultrafast Fibre", speed: "up to 550Mbps" },
  { key: "gigabit", name: "Gigabit Fibre", speed: "up to 1000Mbps" },
] as const;

const INTRO_MONTHLY = 10;
const INTRO_BILLS = 3;
const SETUP_FEE = 29.99;
const SETUP_CREDIT_BILL = 13;

const gbp = (n: number) => `£${n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const introTotal = (normal: number) => Math.round((INTRO_MONTHLY * INTRO_BILLS + normal * (24 - INTRO_BILLS)) * 100) / 100;

export default function PlanTerms() {
  return (
    <LegalPage
      title="OCCTA plan and offer terms"
      description="Terms for OCCTA's no-contract (Flex 30) and 24-month (Price Lock 24) broadband plans, the 24-month intro offer and the no-contract set-up credit."
      canonical="/legal/plan-terms"
      lastUpdated="19 December 2026"
    >
      <p>
        Version {PLAN_TERMS_VERSION}. These terms explain our two home broadband plans and the offers that can apply to them. They sit alongside our{" "}
        <Link to="/terms">Contract Information &amp; Customer Agreement</Link>. Your own Contract Summary shows the exact price, offer and charges for your
        order and is the record of what you agreed. If an offer is not shown in your Contract Summary, it does not apply to your order.
      </p>

      <h2>Prices</h2>
      <p>Monthly broadband prices including VAT at 20%. The price for your address is confirmed in your Contract Summary before you agree.</p>
      <table>
        <thead><tr><th>Speed band</th><th>No-contract (Flex 30)</th><th>24-month (Price Lock 24)</th></tr></thead>
        <tbody>
          {BANDS.map((b) => (
            <tr key={b.key}>
              <td>{b.name} ({b.speed})</td>
              <td>{gbp(CHARGED_PRICES[b.key].flex30)} a month</td>
              <td>{gbp(CHARGED_PRICES[b.key].lock24)} a month</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        You can use your own router at no extra cost, or rent an OCCTA router for the monthly price shown before you order. Your first bill comes once
        your line is live. It covers the days from going live up to your billing day, worked out by the day, plus any one-off charges. After that you
        are billed each month in advance.
      </p>

      <h2>No-contract plan (Flex 30)</h2>
      <p>
        Flex 30 is rolling monthly broadband with no minimum term. You can leave at any time on 30 days' notice. There is no early termination charge on
        Flex 30. You pay for your service up to your end date. A separate network cease or migration charge can apply only in the limited cases set out in
        section 13 of the <Link to="/terms">Contract Information &amp; Customer Agreement</Link>.
      </p>
      <p>
        Our consumer agreement has no CPI-, RPI-, inflation-linked or percentage price rise. If we ever change your Flex 30 price, we tell you the new price
        in pounds and pence on a durable medium at least one month before it starts, and you can leave without penalty as the rules allow.
      </p>
      <p>You can change speed, or move to the 24-month plan, at any time. A minimum term only starts if you expressly agree to one.</p>

      <h3>Set-up charge and set-up credit</h3>
      <p>
        Where your Contract Summary shows a Flex 30 set-up charge (normally {gbp(SETUP_FEE)}), it is added to your first bill. We pay it back in full as a
        credit on your {SETUP_CREDIT_BILL}th monthly bill, if your service is still active then. Your first part-month bill, if you have one, is not counted
        as a monthly bill. While we are waiving set-up for our first customers, your Contract Summary shows the set-up as free and there is nothing to pay
        back.
      </p>

      <h2>24-month plan (Price Lock 24)</h2>
      <p>
        Price Lock 24 has a 24-month minimum term from the date your service goes live. There is no set-up charge for remote activation. Your monthly
        broadband price stays fixed for the 24 months, except where a change is required or allowed by law in a way that does not give you a right to
        leave. There are no CPI-, RPI-, inflation-linked or percentage rises.
      </p>
      <p>
        If you leave during the minimum term and no penalty-free exit right applies, an early termination charge may apply. It starts from the broadband
        charges still to come for the rest of the minimum term, takes off VAT that is no longer due and costs we reasonably save, and is never more than the
        charges left. Section 12 of the <Link to="/terms">Contract Information &amp; Customer Agreement</Link> has the full rule.
      </p>
      <p>
        After 24 months your service carries on month to month and you can leave on 30 days' notice with no early termination charge. A new minimum term
        only starts if you expressly agree to one. Adding a router, an extra or another service never extends your minimum term on its own.
      </p>

      <h3>Intro offer</h3>
      <p>
        When the intro offer is open and shown in your Contract Summary, your broadband is {gbp(INTRO_MONTHLY)} a month for any part-month at the start and
        your first {INTRO_BILLS} monthly bills. After that you pay the normal Price Lock 24 price for the rest of the 24 months. Router rental and extras are
        charged at their normal prices. The offer is for new 24-month orders placed by the closing date shown on the order page and in your Contract Summary
        (currently 31 March 2027), and is not available on Flex 30 or to business customers.
      </p>
      <table>
        <thead><tr><th>Speed band</th><th>First {INTRO_BILLS} monthly bills</th><th>Then</th><th>Broadband total over 24 months</th></tr></thead>
        <tbody>
          {BANDS.map((b) => (
            <tr key={b.key}>
              <td>{b.name}</td>
              <td>{gbp(INTRO_MONTHLY)} a month</td>
              <td>{gbp(CHARGED_PRICES[b.key].lock24)} a month</td>
              <td>{gbp(introTotal(CHARGED_PRICES[b.key].lock24))}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        If you leave during the minimum term, any early termination charge starts from the charges still to come under the offer: the intro price for any
        intro months left and the normal price for the months after.
      </p>

      <h2>Cancelling within 14 days</h2>
      <p>
        You can cancel within 14 days of agreeing to your order, as set out in section 15 of the{" "}
        <Link to="/terms">Contract Information &amp; Customer Agreement</Link> and on our <Link to="/cancellation">cancellation page</Link>.
      </p>

      <h2>Business customers</h2>
      <p>These plan and offer terms are for residential customers. Business customers receive their own quote and terms.</p>
    </LegalPage>
  );
}
