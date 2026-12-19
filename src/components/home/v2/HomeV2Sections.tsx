import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useHomeOffers } from "@/lib/pricing/useHomeOffers";
import type { SpeedBucket } from "@/lib/pricing/fairPricing";
import { setPreferredSpeedBucket } from "@/lib/journey2/prefill";
import { prewarmAssignedJourney } from "@/lib/journey2/route";
import { getFromPrices } from "@/lib/pricing/engine";
import { companyConfig } from "@/lib/companyConfig";
import routerImg from "@/assets/home/occta-router.webp";
import "./homeV2.css";

const gbp = (n: number) => `£${n.toFixed(2)}`;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

type Band = { key: SpeedBucket; name: string; mb: number; bars: number; hot?: boolean; devices: string[]; uses: [string, string] };
const BANDS: Band[] = [
  { key: "essential", name: "Essential 80", mb: 80, bars: 1, devices: ["phone", "laptop"], uses: ["1 to 2 people", "HD streaming"] },
  { key: "superfast", name: "Superfast 330", mb: 330, bars: 4, hot: true, devices: ["tv", "laptop", "phone", "tablet"], uses: ["Family homes", "4K on a few screens"] },
  { key: "ultrafast", name: "Ultrafast 550", mb: 550, bars: 6, devices: ["tv", "game", "laptop", "phone", "tablet"], uses: ["Gamers and big downloads", "Lots of devices"] },
  { key: "gigabit", name: "Gigabit 1000", mb: 1000, bars: 10, devices: ["desk", "tv", "game", "laptop", "phone", "tablet"], uses: ["Home offices", "Fast uploads"] },
];

/** Adds .in to every .rv element inside the root once it scrolls into view. */
function useReveal(root: React.RefObject<HTMLElement>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>(".rv"));
    if (!("IntersectionObserver" in window)) {
      items.forEach((i) => i.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.12 },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [root]);
}

const Use = ({ id, className }: { id: string; className?: string }) => (
  <svg className={className} aria-hidden="true"><use href={`#hv2-${id}`} /></svg>
);

/** Icon set drawn for the V2 home page (flat, brand colours). */
function IconSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <symbol id="hv2-nocontract" viewBox="0 0 48 48"><g stroke="#0d0d0d" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"><rect x="8" y="4" width="24" height="32" fill="#fff" /><path d="M13 12h14M13 18h14M13 24h8" fill="none" /><circle cx="34" cy="34" r="10" fill="#ffe500" /><path d="M30 30l8 8M38 30l-8 8" /></g></symbol>
        <symbol id="hv2-exit" viewBox="0 0 48 48"><g stroke="#0d0d0d" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" fill="none"><rect x="6" y="6" width="22" height="36" fill="#ffe500" /><path d="M24 24h18M36 18l6 6-6 6" /></g><circle cx="21" cy="25" r="2" fill="#0d0d0d" /></symbol>
        <symbol id="hv2-lock" viewBox="0 0 48 48"><g stroke="#0d0d0d" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"><rect x="6" y="10" width="36" height="32" fill="#fff" /><rect x="6" y="10" width="36" height="10" fill="#ffe500" /><path d="M15 5v9M33 5v9M15 31l6 5 12-11" fill="none" /></g></symbol>
        <symbol id="hv2-headset" viewBox="0 0 48 48"><g stroke="#0d0d0d" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"><path d="M10 28v-6a14 14 0 0128 0v6" fill="none" /><rect x="5" y="25" width="10" height="13" fill="#ffe500" /><rect x="33" y="25" width="10" height="13" fill="#ffe500" /><path d="M38 38c0 4-4 6-10 6" fill="none" /></g></symbol>
        <symbol id="hv2-tv" viewBox="0 0 48 48"><rect x="4" y="7" width="40" height="28" fill="#0d0d0d" /><rect x="8" y="11" width="32" height="20" fill="#ffe500" /><path d="M21 15v12l9-6z" fill="#0d0d0d" /><path d="M16 42h16M24 35v7" stroke="#0d0d0d" strokeWidth="3" strokeLinecap="round" /></symbol>
        <symbol id="hv2-laptop" viewBox="0 0 48 48"><g stroke="#0d0d0d" strokeWidth="3" strokeLinejoin="round"><rect x="10" y="9" width="28" height="21" fill="#fff" /><rect x="14.5" y="13.5" width="19" height="12" fill="#ffe500" stroke="none" /><path d="M4 37h40l-4-7H8z" fill="#0d0d0d" /></g></symbol>
        <symbol id="hv2-phone" viewBox="0 0 48 48"><rect x="14" y="3" width="20" height="42" rx="4" fill="#0d0d0d" /><rect x="17.5" y="8" width="13" height="28" fill="#ffe500" /><circle cx="24" cy="40.5" r="2" fill="#fff" /></symbol>
        <symbol id="hv2-tablet" viewBox="0 0 48 48"><rect x="8" y="5" width="32" height="38" rx="3" fill="#0d0d0d" /><rect x="12" y="9" width="24" height="28" fill="#fff" /><path d="M16 15h16M16 21h10" stroke="#0d0d0d" strokeWidth="3" /></symbol>
        <symbol id="hv2-game" viewBox="0 0 48 48"><g stroke="#0d0d0d" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"><path d="M11 16h26a7 7 0 017 7l-2 13a4.5 4.5 0 01-8 2l-4-5H18l-4 5a4.5 4.5 0 01-8-2L4 23a7 7 0 017-7z" fill="#ffe500" /><path d="M14 22v8M10 26h8" fill="none" /></g><circle cx="32" cy="24" r="2.4" fill="#0d0d0d" /><circle cx="37" cy="29" r="2.4" fill="#0d0d0d" /></symbol>
        <symbol id="hv2-desk" viewBox="0 0 48 48"><rect x="4" y="5" width="40" height="27" fill="#0d0d0d" /><rect x="8" y="9" width="32" height="19" fill="#fff" /><path d="M13 14h14M13 20h20M18 42h12M24 32v10" stroke="#0d0d0d" strokeWidth="3" strokeLinecap="round" /><rect x="31" y="12" width="6" height="6" fill="#ffe500" /></symbol>
        <symbol id="hv2-box" viewBox="0 0 48 48"><g stroke="#0d0d0d" strokeWidth="3" strokeLinejoin="round"><path d="M5 15l19-9 19 9v21l-19 9-19-9z" fill="#ffe500" /><path d="M5 15l19 9 19-9M24 24v21" fill="none" /><path d="M14.5 10.5l19 9v7" fill="none" /></g></symbol>
        <symbol id="hv2-pin" viewBox="0 0 48 48"><path d="M24 45S9 30 9 19a15 15 0 0130 0c0 11-15 26-15 26z" fill="#fff" stroke="#0d0d0d" strokeWidth="3" strokeLinejoin="round" /><circle cx="24" cy="19" r="6" fill="#0d0d0d" /></symbol>
        <symbol id="hv2-doc" viewBox="0 0 48 48"><g stroke="#0d0d0d" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"><path d="M10 4h20l8 8v32H10z" fill="#fff" /><path d="M16 18h16M16 25h16M16 32h10" fill="none" /></g><circle cx="35" cy="37" r="8" fill="#12a14d" /><path d="M31.5 37l2.5 2.5 5-5" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></symbol>
        <symbol id="hv2-home" viewBox="0 0 48 48"><g stroke="#0d0d0d" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"><path d="M5 22L24 7l19 15v21H5z" fill="#fff" /><path d="M17 30a10 10 0 0114 0M12 25a17 17 0 0124 0" fill="none" /></g><circle cx="24" cy="36" r="3" fill="#0d0d0d" /></symbol>
        <symbol id="hv2-check" viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="#12a14d" /><path d="M14 24.5l7 7 13-14" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></symbol>
        <symbol id="hv2-sim" viewBox="0 0 48 48"><g stroke="#0d0d0d" strokeWidth="3" strokeLinejoin="round"><path d="M11 4h18l9 9v31H11z" fill="#fff" /><rect x="16" y="20" width="17" height="17" fill="#ffe500" /><path d="M24.5 20v17M16 28.5h17" fill="none" strokeWidth="2.5" /></g></symbol>
        <symbol id="hv2-handset" viewBox="0 0 48 48"><path d="M13 5l7 9-4 6c3 5 7 9 12 12l6-4 9 7-4 8C21 42 6 27 5 9z" fill="#fff" stroke="#0d0d0d" strokeWidth="3" strokeLinejoin="round" /></symbol>
        <symbol id="hv2-bill" viewBox="0 0 48 48"><g stroke="#0d0d0d" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"><path d="M9 4h30v40l-5-3-5 3-5-3-5 3-5-3-5 3z" fill="#fff" /><path d="M15 13h18M15 20h12" fill="none" /></g><rect x="15" y="26" width="18" height="8" fill="#ffe500" /></symbol>
        <symbol id="hv2-speed" viewBox="0 0 48 48"><g stroke="#0d0d0d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M6 34a18 18 0 0136 0z" fill="#ffe500" /><path d="M24 34l10-11" fill="none" /></g><circle cx="24" cy="34" r="4" fill="#0d0d0d" /></symbol>
        <symbol id="hv2-chat" viewBox="0 0 48 48"><path d="M5 7h38v26H20l-9 8v-8H5z" fill="#fff" stroke="#0d0d0d" strokeWidth="3" strokeLinejoin="round" /><circle cx="16" cy="20" r="2.5" fill="#0d0d0d" /><circle cx="24" cy="20" r="2.5" fill="#0d0d0d" /><circle cx="32" cy="20" r="2.5" fill="#0d0d0d" /></symbol>
        <symbol id="hv2-cross" viewBox="0 0 24 24"><rect width="24" height="24" fill="#e9e7e1" /><path d="M7 7l10 10M17 7L7 17" stroke="#0d0d0d" strokeWidth="3" strokeLinecap="round" /></symbol>
        <symbol id="hv2-film" viewBox="0 0 48 48"><rect x="4" y="10" width="40" height="28" fill="#0d0d0d" /><path d="M4 16h40M4 32h40" stroke="#fff" strokeWidth="3" strokeDasharray="4 4" /><path d="M20 19v10l9-5z" fill="#ffe500" /></symbol>
        <symbol id="hv2-photos" viewBox="0 0 48 48"><g stroke="#0d0d0d" strokeWidth="3" strokeLinejoin="round"><rect x="10" y="6" width="32" height="26" fill="#fff" /><rect x="5" y="14" width="32" height="28" fill="#ffe500" /><path d="M9 38l9-10 6 6 5-5 8 9z" fill="#0d0d0d" /></g><circle cx="28" cy="22" r="3" fill="#0d0d0d" /></symbol>
        <symbol id="hv2-tick" viewBox="0 0 24 24"><rect width="24" height="24" fill="#0d0d0d" /><path d="M6 12.5l4 4 8-9" fill="none" stroke="#ffe500" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      </defs>
    </svg>
  );
}

const FILES = [
  { gb: 5, label: "HD film", icon: "film", name: "HD film, 5GB" },
  { gb: 20, label: "4K film", icon: "tv", name: "4K film, 20GB" },
  { gb: 50, label: "Big game", icon: "game", name: "Big game, 50GB" },
  { gb: 10, label: "Photo backup", icon: "photos", name: "Photo backup, 10GB" },
];
const fmtTime = (s: number) =>
  s >= 3600 ? `${Math.floor(s / 3600)}h ${Math.round((s % 3600) / 60)}m` : s >= 60 ? `${Math.round(s / 60)} min` : `${Math.round(s)} sec`;

function SpeedRace() {
  const [gb, setGb] = useState(5);
  const [run, setRun] = useState(0);
  const lanesRef = useRef<HTMLDivElement>(null);
  const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const el = lanesRef.current;
    if (!el || !("IntersectionObserver" in window)) { setRun(1); return; }
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { setRun((r) => r || 1); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!run || !lanesRef.current) return;
    const slow = (gb * 8000) / 80;
    lanesRef.current.querySelectorAll<HTMLElement>(".lane").forEach((lane) => {
      const mb = Number(lane.dataset.mb);
      const bar = lane.querySelector<HTMLElement>(".track i");
      if (!bar) return;
      const secs = (gb * 8000) / mb;
      bar.style.transition = "none";
      bar.style.width = "0";
      void bar.offsetWidth;
      bar.style.transition = `width ${reduce ? 0 : Math.max(0.25, (4 * secs) / slow)}s linear`;
      bar.style.width = "100%";
    });
  }, [gb, run, reduce]);

  const file = FILES.find((f) => f.gb === gb)!;
  return (
    <section className="wrap" aria-labelledby="hv2-race-h">
      <div className="race">
        <div className="race-top">
          <h2 className="head2 rv" id="hv2-race-h">How fast is fast?</h2>
          <div className="files rv" role="radiogroup" aria-label="What are you downloading?">
            {FILES.map((f) => (
              <label key={f.gb}>
                <input type="radio" name="hv2-file" value={f.gb} checked={gb === f.gb} onChange={() => { setGb(f.gb); setRun((r) => r + 1); }} />
                <span><Use id={f.icon} />{f.label}</span>
              </label>
            ))}
          </div>
        </div>
        <div ref={lanesRef}>
          {BANDS.map((b) => (
            <div key={b.key} className={`lane${b.hot ? " hot" : ""}`} data-mb={b.mb}>
              <b>{b.mb}Mb</b>
              <div className="track"><i /></div>
              <span className="t num">{fmtTime((gb * 8000) / b.mb)}</span>
            </div>
          ))}
        </div>
        <p className="note">{file.name}. Times at the plan's top speed; your address, wifi and the far end can slow things down.</p>
      </div>
    </section>
  );
}

function BillsCalculator({ prices, router, setup, creditBill }: { prices: Record<SpeedBucket, { flex30: number }>; router: number | null; setup: number; creditBill: number | null }) {
  const [band, setBand] = useState<SpeedBucket>("essential");
  const [useRouter, setUseRouter] = useState(router != null);
  const [day, setDay] = useState(1);

  const view = useMemo(() => {
    const monthly = Math.round((prices[band].flex30 + (useRouter && router ? router : 0)) * 100) / 100;
    // Example: line goes live today; the first bill covers today up to the day before the bill day.
    const now = new Date();
    const y = now.getFullYear(); const mo = now.getMonth(); const d = now.getDate();
    let next = new Date(y, mo, day);
    if (next <= new Date(y, mo, d)) next = new Date(y, mo + 1, day);
    const start = new Date(y, mo, d);
    const days = Math.max(1, Math.round((next.getTime() - start.getTime()) / 864e5));
    const cycle = Math.round((next.getTime() - new Date(next.getFullYear(), next.getMonth() - 1, day).getTime()) / 864e5);
    const pro = Math.round(((monthly * days) / cycle) * 100) / 100;
    const last = new Date(next.getTime() - 864e5);
    const nBills = creditBill ?? 12;
    const bills = Array.from({ length: Math.max(12, nBills) }, (_, i) => (creditBill && i + 1 === creditBill ? monthly - setup : monthly));
    return { monthly, pro, first: Math.round((pro + setup) * 100) / 100, span: `${d} ${MONTHS[mo]} to ${last.getDate()} ${MONTHS[last.getMonth()]}`, bills };
  }, [band, useRouter, router, day, prices, setup, creditBill]);

  const top = Math.max(...view.bills, 1);
  return (
    <div className="calc rv">
      <fieldset><legend>Speed</legend>
        <div className="seg">
          {BANDS.map((b) => (
            <label key={b.key}><input type="radio" name="hv2-sp" checked={band === b.key} onChange={() => setBand(b.key)} /><span>{b.mb}Mb</span></label>
          ))}
        </div>
      </fieldset>
      {router != null && (
        <fieldset><legend>Router</legend>
          <div className="seg two">
            <label><input type="radio" name="hv2-rt" checked={useRouter} onChange={() => setUseRouter(true)} /><span>Rent ours, {gbp(router)}</span></label>
            <label><input type="radio" name="hv2-rt" checked={!useRouter} onChange={() => setUseRouter(false)} /><span>Use my own</span></label>
          </div>
        </fieldset>
      )}
      <fieldset><legend>Bill day</legend>
        <div className="seg two">
          {[1, 15].map((n) => (
            <label key={n}><input type="radio" name="hv2-dy" checked={day === n} onChange={() => setDay(n)} /><span>The {n === 1 ? "1st" : "15th"}</span></label>
          ))}
        </div>
      </fieldset>
      <div className="today">
        <div>
          <small>First bill if your line went live today</small>
          <small>{view.span}: {gbp(view.pro)}{setup > 0 ? ` + set-up ${gbp(setup)}` : ""}</small>
        </div>
        <strong className="num">{gbp(view.first)}</strong>
      </div>
      <div className="bars" role="img" style={{ gridTemplateColumns: `repeat(${view.bills.length}, minmax(0, 1fr))` }}
        aria-label={creditBill ? `Monthly bills of ${gbp(view.monthly)}, then bill ${creditBill} of ${gbp(view.monthly - setup)} after the set-up credit` : `Twelve monthly bills of ${gbp(view.monthly)}`}>
        {view.bills.map((amt, i) => (
          <div key={i} className={creditBill && i + 1 === creditBill ? "credit" : ""} style={{ height: `${Math.max(6, (amt / top) * 100)}%` }} title={`Bill ${i + 1}: ${gbp(amt)}`} />
        ))}
      </div>
      <div className="bars-key"><span className="num">{gbp(view.monthly)} a month</span><span>{creditBill ? `Bill ${creditBill}: ${gbp(setup)} back` : "Same every month"}</span></div>
    </div>
  );
}

const FAQ = (intro: string | null, setupLine: string) => [
  { q: "Can I really leave any time?", a: "Yes. On rolling monthly there's no minimum term and nothing left to pay off. Give 30 days' notice from your account or by phone." },
  { q: "Will my price go up?", a: "On the 24-month price lock your broadband price is fixed for the 24 months. On rolling monthly there are no CPI or percentage rises; if we ever change the price we tell you at least a month before, in pounds and pence, and you can leave without penalty." },
  { q: "How is my first bill worked out?", a: `Your first bill comes once your line is live. It covers the days up to your bill day, worked out by the day${setupLine}. After that it's the same each month by Direct Debit.` },
  ...(intro ? [{ q: "What's the 24-month intro offer?", a: intro }] : []),
  { q: "Do I have to call my old provider?", a: "Usually not. For most switches we arrange it for you under One Touch Switch, and tell you if anything needs you." },
  { q: "Do I need a landline?", a: "No. Our broadband doesn't need a phone line. Add Home Phone if you want a number." },
];

export default function HomeV2Sections() {
  const root = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const offers = useHomeOffers();
  const [term, setTerm] = useState<"flex" | "lock">("flex");
  const [open, setOpen] = useState(0);
  useReveal(root);

  const from = getFromPrices();
  const lockTotal = (p: number) => (offers.intro ? offers.intro.monthly * offers.intro.bills + p * (24 - offers.intro.bills) : p * 24);
  const setupLine = offers.flexSetup > 0 ? `, plus the ${gbp(offers.flexSetup)} set-up on rolling monthly` : "";
  const introText = offers.intro
    ? `Order the 24-month price lock and your broadband is ${gbp(offers.intro.monthly)} a month for any part-month at the start and your first ${offers.intro.bills} monthly bills, then the normal price, fixed to month 24. Router and extras are charged as normal.`
    : null;

  const choose = (bucket: SpeedBucket) => {
    setPreferredSpeedBucket(bucket);
    prewarmAssignedJourney();
    navigate("/order");
  };

  const ticker = [
    "No contract", "Leave on 30 days' notice", "No CPI or % rises", "UK team",
    offers.setupCreditBill ? `Set-up back on bill ${offers.setupCreditBill}` : offers.flexSetupWas ? "Free set-up for now" : "See your first bill before you order",
    ...(offers.intro ? [`24 months: ${gbp(offers.intro.monthly)} for ${offers.intro.bills} months`] : []),
  ];

  return (
    <div className="hv2" ref={root}>
      <IconSprite />

      <ul className="trust" aria-label="Why OCCTA">
        <li className="rv"><Use id="nocontract" className="i" /><span>No contract<small>Rolling monthly</small></span></li>
        <li className="rv" style={{ "--d": 1 } as React.CSSProperties}><Use id="exit" className="i" /><span>Leave any time<small>30 days' notice, nothing to pay off</small></span></li>
        <li className="rv" style={{ "--d": 2 } as React.CSSProperties}><Use id="lock" className="i" /><span>No CPI or % rises<small>Or lock your price for 24 months</small></span></li>
        <li className="rv" style={{ "--d": 3 } as React.CSSProperties}><Use id="headset" className="i" /><span>UK team<small>{companyConfig.phone.display}</small></span></li>
      </ul>

      <div className="ticker" aria-hidden="true">
        <div className="run">{[...ticker, ...ticker].map((t, i) => <span key={i}>{t}</span>)}</div>
      </div>

      <section className="wrap" id="plans" aria-labelledby="hv2-plans-h">
        <div className="plans-top">
          <div>
            <h2 className="head2 rv" id="hv2-plans-h">Pick your speed</h2>
            <p className="sub rv" style={{ "--d": 1 } as React.CSSProperties}>Four speeds. Rolling monthly, or lock your price for 24 months.</p>
          </div>
          <div className="switch rv" role="radiogroup" aria-label="Plan type">
            <label><input type="radio" name="hv2-term" checked={term === "flex"} onChange={() => setTerm("flex")} /><span>Rolling monthly</span></label>
            <label><input type="radio" name="hv2-term" checked={term === "lock"} onChange={() => setTerm("lock")} /><span>24-month price lock</span></label>
          </div>
        </div>
        <div className="tiles">
          {BANDS.map((b, i) => {
            const p = offers.prices[b.key];
            const showIntro = term === "lock" && offers.intro;
            return (
              <article key={b.key} className={`tile rv${b.hot ? " hot" : ""}`} style={{ "--d": i } as React.CSSProperties}>
                {b.hot && <span className="flag">Good all-rounder</span>}
                <div className="devices" aria-hidden="true">{b.devices.map((d) => <Use key={d} id={d} />)}</div>
                <h3>{b.name}</h3>
                <div className="speed num">{b.mb}<small>Mb</small></div>
                <div className="meter" role="img" aria-label={`Speed ${b.bars} of 10`}>
                  {Array.from({ length: 10 }, (_, n) => <i key={n} className={n < b.bars ? "on" : ""} />)}
                </div>
                <div className="price num">{showIntro ? gbp(offers.intro!.monthly) : gbp(term === "lock" ? p.lock24 : p.flex30)}</div>
                <div className="per">
                  {term === "flex"
                    ? "a month. Leave any time."
                    : showIntro
                      ? `a month for ${offers.intro!.bills} months, then ${gbp(p.lock24)}. Fixed to month 24.`
                      : "a month, fixed for 24 months."}
                </div>
                <ul>{b.uses.map((u) => <li key={u}><Use id="tick" />{u}</li>)}</ul>
                <button type="button" className="pick" onClick={() => choose(b.key)} aria-label={`Choose ${b.name}`}>Choose <span aria-hidden="true">→</span></button>
              </article>
            );
          })}
        </div>
        <p className="fine">
          Prices include VAT. Speeds are up to, and depend on your address.{" "}
          {term === "flex"
            ? offers.flexSetup > 0
              ? `Rolling monthly: ${gbp(offers.flexSetup)} set-up${offers.setupCreditBill ? `, paid back on your ${offers.setupCreditBill}th monthly bill` : ""}.`
              : "Rolling monthly: no set-up charge right now."
            : `24-month price lock: no set-up charge, broadband price fixed for 24 months. Broadband total over 24 months: ${BANDS.map((b) => gbp(lockTotal(offers.prices[b.key].lock24))).join(", ")}.`}{" "}
          {offers.routerMonthly != null ? `Router ${gbp(offers.routerMonthly)} a month, or use your own. ` : "Use your own router, or add ours. "}
          Your exact price is in your Contract Summary before you agree. <Link to="/legal/plan-terms">Plan and offer terms</Link>.
        </p>
      </section>

      <SpeedRace />

      <section className="wrap" aria-labelledby="hv2-bills-h">
        <div className="bills-sec">
          <div className="bills-copy">
            <h2 className="head2 rv" id="hv2-bills-h">See your bills first</h2>
            <ul className="points">
              <li className="rv"><Use id="bill" className="i" />Same price every month</li>
              <li className="rv" style={{ "--d": 1 } as React.CSSProperties}><Use id="lock" className="i" />Pick your bill day</li>
              <li className="rv" style={{ "--d": 2 } as React.CSSProperties}><Use id="check" className="i" />
                {offers.setupCreditBill ? `Set-up back on bill ${offers.setupCreditBill}` : "Your Contract Summary shows every charge first"}
              </li>
            </ul>
          </div>
          <BillsCalculator prices={offers.prices} router={offers.routerMonthly} setup={offers.flexSetup} creditBill={offers.setupCreditBill} />
        </div>
      </section>

      <section className="wrap" aria-labelledby="hv2-cmp-h">
        <h2 className="head2 rv" id="hv2-cmp-h">How we compare</h2>
        <div className="cmp-wrap rv">
          <table className="compare">
            <thead><tr><th scope="col"><span className="sr">Feature</span></th><th scope="col" className="us">OCCTA rolling monthly</th><th scope="col">Typical 24-month deal</th></tr></thead>
            <tbody>
              <tr><th scope="row">Minimum term</th><td className="us"><span><Use id="tick" />None</span></td><td><span><Use id="cross" />18 to 24 months</span></td></tr>
              <tr><th scope="row">Leaving early</th><td className="us"><span><Use id="tick" />30 days' notice, no months to pay off</span></td><td><span><Use id="cross" />Pay for the months left</span></td></tr>
              <tr><th scope="row">Price rises</th><td className="us"><span><Use id="tick" />No CPI or % rises; any change told a month ahead, free to leave</span></td><td><span><Use id="cross" />Often a set rise every April</span></td></tr>
              <tr><th scope="row">Set-up</th><td className="us"><span><Use id="tick" />{offers.setupCreditBill ? `Paid back on bill ${offers.setupCreditBill}` : offers.flexSetup > 0 ? gbp(offers.flexSetup) : "Free right now"}</span></td><td><span><Use id="cross" />Often charged and kept</span></td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="wrap" aria-labelledby="hv2-steps-h">
        <h2 className="head2 rv" id="hv2-steps-h">Online in four steps</h2>
        <div className="steps">
          <div className="step rv"><div className="pic"><Use id="pin" /></div><h3>Check your address</h3><p>See your speeds and prices.</p></div>
          <div className="step rv" style={{ "--d": 1 } as React.CSSProperties}><div className="pic"><Use id="doc" /></div><h3>See it all first</h3><p>Your Contract Summary shows every charge before you agree.</p></div>
          <div className="step rv" style={{ "--d": 2 } as React.CSSProperties}><div className="pic"><Use id="box" /></div><h3>Router by post</h3><p>If you rent ours. Or plug in your own.</p></div>
          <div className="step rv" style={{ "--d": 3 } as React.CSSProperties}><div className="pic"><Use id="home" /></div><h3>You're online</h3><p>We handle the switch from your old provider.</p></div>
        </div>
      </section>

      <section className="wrap" aria-labelledby="hv2-app-h">
        <div className="app-sec">
          <div className="app-stage">
            <div className="phone rv" aria-hidden="true">
              <div className="screen">
                <div className="hi">Hi Sam</div>
                <div className="live"><span>Your line</span><b>● Live</b></div>
                <div className="bill"><span>Next bill</span><strong className="num">{gbp(offers.prices.superfast.flex30)}</strong></div>
                <div className="grid">
                  <span><Use id="bill" />Bills</span><span><Use id="speed" />Service status</span>
                  <span><Use id="exit" />Give notice</span><span><Use id="chat" />Get help</span>
                </div>
              </div>
            </div>
          </div>
          <div className="app-copy">
            <h2 className="head2 rv" id="hv2-app-h">It's all in your account</h2>
            <ul className="points">
              <li className="rv"><Use id="speed" className="i" />Check your line and service status</li>
              <li className="rv" style={{ "--d": 1 } as React.CSSProperties}><Use id="bill" className="i" />See and download every bill</li>
              <li className="rv" style={{ "--d": 2 } as React.CSSProperties}><Use id="exit" className="i" />Give notice online</li>
              <li className="rv" style={{ "--d": 3 } as React.CSSProperties}><Use id="chat" className="i" />Get help from our UK team</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap" id="extras" aria-labelledby="hv2-extras-h">
        <h2 className="head2 rv" id="hv2-extras-h">Add a phone or a SIM</h2>
        <div className="extras">
          <Link to="/landline" className="extra rv"><div className="pic"><Use id="handset" /></div><div><h3>Home Phone</h3><div className="price num">from £{from.landline} <small>a month</small></div><p>Keep your number. Works over your broadband.</p></div></Link>
          <Link to="/sim" className="extra rv" style={{ "--d": 1 } as React.CSSProperties}><div className="pic"><Use id="sim" /></div><div><h3>SIM</h3><div className="price num">from £{from.sim} <small>a month</small></div><p>Also no contract.</p></div></Link>
        </div>
      </section>

      <section className="wrap faq" id="faq" aria-labelledby="hv2-faq-h">
        <h2 className="head2 rv" id="hv2-faq-h">Quick answers</h2>
        <div className="cards">
          {FAQ(introText, setupLine).map((f, i) => (
            <div key={f.q} className={`qc${open === i ? " open" : ""}`}>
              <button type="button" aria-expanded={open === i} aria-controls={`hv2-faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                {f.q}<i aria-hidden="true">{open === i ? "−" : "+"}</i>
              </button>
              <div className="ans" id={`hv2-faq-${i}`}><div><p>{f.a}</p></div></div>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap" aria-labelledby="hv2-cta-h">
        <div className="cta">
          <div>
            <h2 className="head2 rv" id="hv2-cta-h">Ready when you are</h2>
            <p className="rv" style={{ "--d": 1 } as React.CSSProperties}>Check your address, pick a speed and see your first bill before you agree to anything.</p>
            <a className="btn rv" style={{ "--d": 2 } as React.CSSProperties} href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); document.querySelector<HTMLInputElement>("#hero-postcode")?.focus({ preventScroll: true }); }}>Check my address</a>
          </div>
          <img src={routerImg} alt="" width={180} height={310} loading="lazy" />
        </div>
      </section>
    </div>
  );
}
