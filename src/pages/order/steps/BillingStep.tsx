import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DD_GUARANTEE_TEXT } from "@/lib/legal/directDebitGuarantee";
import { money, type Journey2Session } from "@/lib/journey2/client";
import { firstBillFromSnapshot } from "@/lib/journey2/firstBill";
import FirstBillPreview from "./FirstBillPreview";

const DAYS = [1, 5, 10, 15, 20, 25, 28];

/** Shows a sort code as 12-34-56 while the value stays digits only. */
const formatSortCode = (digits: string) => digits.replace(/(\d{2})(?=\d)/g, "$1-");

/**
 * Journey 2 — billing day and Direct Debit Instruction, collected only after
 * mobile verification and contract acceptance. Card payment is deliberately not offered.
 */
export default function BillingStep({
  session, saving, onSave, onBack,
}: {
  session: Journey2Session;
  saving: boolean;
  onSave: (payload: Record<string, unknown>) => void;
  onBack?: () => void;
}) {
  // Pre-fill from what the customer already told us: the billing address they
  // gave on Your details if it differs from the service address, otherwise the service address.
  const details = session.customer_details;
  const differentBilling = details?.billing_address_same === false ? details.billing_address : null;
  const addr = session.service_address;
  const prefillAddress = differentBilling
    ? [differentBilling.address_line_1, differentBilling.address_line_2, differentBilling.town].filter(Boolean).join(", ")
    : addr ? [addr.address_line_1, addr.address_line_2, addr.town, addr.county].filter(Boolean).join(", ") : "";
  const prefillPostcode = differentBilling?.postcode ?? addr?.postcode ?? session.postcode ?? "";
  const [day, setDay] = useState(String(session.billing_anchor_day ?? 1));
  const [holder, setHolder] = useState(session.dd_masked?.account_holder_name ?? details?.full_name ?? "");
  const [sort, setSort] = useState("");
  const [account, setAccount] = useState("");
  const [bank, setBank] = useState(session.dd_masked?.bank_name ?? "");
  const [billingAddress, setBillingAddress] = useState(prefillAddress);
  const [postcode, setPostcode] = useState(prefillPostcode);
  const [ddConfirmed, setDdConfirmed] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const firstBill = useMemo(
    () => firstBillFromSnapshot(session.price_snapshot, session.preferred_start_date, Number(day)),
    [session.price_snapshot, session.preferred_start_date, day],
  );

  const digitsOnly = (v: string) => v.replace(/\D/g, "");
  const alreadyStored = !!session.dd_masked;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const s = digitsOnly(sort), a = digitsOnly(account);
    if (holder.trim().length < 2) return setErr("Please enter the account holder's name.");
    if (s.length !== 6) return setErr("Sort code must be 6 digits.");
    if (a.length !== 8) return setErr("Account number must be 8 digits.");
    if (bank.trim().length < 2) return setErr("Please enter your bank name.");
    if (billingAddress.trim().length < 3 || postcode.trim().length < 3) return setErr("Please enter your billing address and postcode.");
    if (!ddConfirmed) return setErr("Please confirm the Direct Debit instruction.");
    setErr(null);
    onSave({
      billing_anchor_day: Number(day),
      dd_consent: true,
      dd_details: {
        account_holder_name: holder.trim(),
        sort_code: s,
        account_number: a,
        bank_name: bank.trim(),
        billing_address: billingAddress.trim(),
        postcode: postcode.trim().toUpperCase(),
        uk_account_confirmed: true,
        payer_authorised_confirmed: true,
      },
    });
  };

  return (
    <form onSubmit={submit} className="border-4 border-foreground p-4 sm:p-6 space-y-5">
      <div>
        <h1 className="font-display uppercase text-2xl">Set up your Direct Debit</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Your contract is accepted. Add the bank details we'll use for future bills. <strong>{money(0)}</strong> is due now;
          your first collection only happens after the Direct Debit is active and we've given you advance notice.
        </p>
      </div>

      <div className="max-w-xs">
        <Label htmlFor="j2-billing-day">Preferred billing day each month</Label>
        <Select value={day} onValueChange={setDay}>
          <SelectTrigger id="j2-billing-day"><SelectValue placeholder="Choose a day" /></SelectTrigger>
          <SelectContent>
            {DAYS.map((d) => <SelectItem key={d} value={String(d)}>Day {d}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <FirstBillPreview estimate={firstBill} anchorDay={Number(day)} anchorChosen />

      {alreadyStored && (
        <p className="border-2 border-border p-3 text-sm">
          We already hold an instruction for {session.dd_masked?.bank_name} ending{" "}
          <strong>••••{session.dd_masked?.last4}</strong>. Re-entering your details below replaces it.
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label htmlFor="j2-dd-holder">Account holder name</Label>
          <Input id="j2-dd-holder" value={holder} onChange={(e) => setHolder(e.target.value)} autoComplete="name" maxLength={100} required />
        </div>
        <div>
          <Label htmlFor="j2-dd-sort">Sort code</Label>
          <Input id="j2-dd-sort" inputMode="numeric" autoComplete="off" value={formatSortCode(sort)}
            onChange={(e) => setSort(digitsOnly(e.target.value).slice(0, 6))}
            placeholder="00-00-00" maxLength={8} required />
          <p className="text-xs text-muted-foreground mt-1">6 digits, as shown on your card or statement</p>
        </div>
        <div>
          <Label htmlFor="j2-dd-acct">Account number</Label>
          <Input id="j2-dd-acct" inputMode="numeric" autoComplete="off" value={account}
            onChange={(e) => setAccount(digitsOnly(e.target.value).slice(0, 8))}
            placeholder="00000000" maxLength={8} required />
          <p className="text-xs text-muted-foreground mt-1">8 digits</p>
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="j2-dd-bank">Bank name</Label>
          <Input id="j2-dd-bank" value={bank} onChange={(e) => setBank(e.target.value)} maxLength={100} required />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="j2-dd-addr">Billing address</Label>
          <Input id="j2-dd-addr" value={billingAddress} onChange={(e) => setBillingAddress(e.target.value)} maxLength={400} required />
        </div>
        <div>
          <Label htmlFor="j2-dd-pc">Billing postcode</Label>
          <Input id="j2-dd-pc" value={postcode} onChange={(e) => setPostcode(e.target.value.toUpperCase())} maxLength={12} required />
        </div>
      </div>

      <div className="flex items-start gap-3 border-2 border-foreground p-4">
        <Checkbox id="j2-dd-confirm" checked={ddConfirmed} onCheckedChange={(v) => setDdConfirmed(v === true)} className="mt-0.5" />
        <Label htmlFor="j2-dd-confirm" className="text-sm font-normal leading-relaxed">
          I confirm this is a UK account that accepts Direct Debits, I am authorised to use it, and I instruct OCCTA LIMITED
          to collect amounts due under my service agreement by Direct Debit, subject to the Direct Debit Guarantee.
        </Label>
      </div>

      <details className="border-2 border-foreground p-4">
        <summary className="cursor-pointer font-display uppercase text-sm tracking-widest">View the Direct Debit Guarantee</summary>
        <p className="text-xs text-muted-foreground mt-3 mb-3">
          A copy of this Direct Debit Instruction and Guarantee will be emailed to you for your records.
        </p>
        <ul className="space-y-2 text-xs text-muted-foreground list-disc pl-5">
          {DD_GUARANTEE_TEXT.split("\n\n").map((p) => <li key={p.slice(0, 24)}>{p}</li>)}
        </ul>
      </details>

      {err && <p className="text-sm text-destructive" role="alert">{err}</p>}

      <div className="grid gap-3 sm:flex sm:flex-wrap">
        {onBack && <Button type="button" variant="outline" onClick={onBack}>Back</Button>}
        <Button type="submit" disabled={saving}>{saving ? "Saving securely…" : "Continue to final review"}</Button>
      </div>
    </form>
  );
}
