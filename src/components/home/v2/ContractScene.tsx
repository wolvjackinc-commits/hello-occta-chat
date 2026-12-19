import { useEffect, useRef, useState } from "react";
import routerImg from "@/assets/home/occta-router.webp";
import "./homeV2.css";

type Mode = "them" | "us";

const PAPER_LINES = (
  <>
    <rect x="88" y="98" width="252" height="340" fill="#0d0d0d" transform="translate(10 10)" />
    <rect x="88" y="98" width="252" height="340" fill="#fff" stroke="#0d0d0d" strokeWidth="6" />
    <text x="110" y="150" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="40" fill="#0d0d0d">24-MONTH</text>
    <text x="110" y="188" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="40" fill="#0d0d0d">CONTRACT</text>
    <rect x="110" y="208" width="200" height="8" fill="#d9d7d0" />
    <rect x="110" y="228" width="170" height="8" fill="#d9d7d0" />
    <rect x="110" y="248" width="190" height="8" fill="#d9d7d0" />
    <rect x="110" y="268" width="120" height="8" fill="#d9d7d0" />
    <text x="110" y="312" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="15" fill="#0d0d0d">Price rise every April</text>
    <text x="110" y="336" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="15" fill="#0d0d0d">Leave early: pay the rest</text>
    <path d="M112 400 c20 -30 30 20 50 -6 s26 -18 40 4 s20 10 34 -10" fill="none" stroke="#0d0d0d" strokeWidth="4" />
    <rect x="110" y="410" width="160" height="4" fill="#0d0d0d" />
  </>
);

const link = (x: number, y: number, a: number, cx: number, cy: number, big: boolean, key: string) =>
  big ? (
    <rect key={key} x={x} y={y} width="36" height="20" rx="10" transform={`rotate(${a} ${cx} ${cy})`} />
  ) : (
    <rect key={key} x={x} y={y} width="32" height="8" rx="4" transform={`rotate(${a} ${cx} ${cy})`} fill="#0d0d0d" />
  );

/**
 * Hero illustration: a usual 24-month contract and a chain locked round the
 * router; switch to OCCTA and the contract tears and the chain falls away.
 * Plays a few times on its own, then rests on OCCTA. Visitors can switch.
 */
export default function ContractScene() {
  const [mode, setMode] = useState<Mode>("us");
  const timers = useRef<number[]>([]);

  const stop = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    // them → us → them → us … then rest on "us".
    const seq: Mode[] = ["them", "us", "them", "us", "them", "us"];
    let at = 300;
    seq.forEach((m, i) => {
      timers.current.push(window.setTimeout(() => setMode(m), at));
      at += i % 2 === 0 ? 1400 : 3800;
    });
    return stop;
  }, []);

  const pick = (m: Mode) => {
    stop();
    setMode(m);
  };

  return (
    <div className="hv2-stage" data-mode={mode}>
      <div className="vs" role="group" aria-label="Compare a usual contract with OCCTA">
        <button type="button" aria-pressed={mode === "them"} onClick={() => pick("them")}>Usual 24-month deal</button>
        <button type="button" aria-pressed={mode === "us"} onClick={() => pick("us")}>OCCTA rolling monthly</button>
      </div>
      <svg className="scene" viewBox="0 0 700 620" role="img" aria-labelledby="hv2-scene-t">
        <title id="hv2-scene-t">
          {mode === "us"
            ? "With OCCTA rolling monthly the contract tears in half and the chain falls off the router: no months left to pay off."
            : "A usual 24-month contract with a chain and padlock round the router: leave early and you pay the months left."}
        </title>
        <defs>
          <clipPath id="hv2-tl"><polygon points="0,0 210,90 210,90 222,130 200,170 224,210 198,250 226,290 202,330 222,370 204,410 214,450 210,620 0,620" /></clipPath>
          <clipPath id="hv2-tr"><polygon points="700,0 210,90 210,90 222,130 200,170 224,210 198,250 226,290 202,330 222,370 204,410 214,450 214,620 700,620" /></clipPath>
        </defs>
        <g transform="rotate(-7 210 270)">
          <g className="tear-l" clipPath="url(#hv2-tl)">{PAPER_LINES}</g>
          <g className="tear-r" clipPath="url(#hv2-tr)">{PAPER_LINES}</g>
        </g>
        <ellipse cx="500" cy="452" rx="130" ry="18" fill="#0d0d0d" opacity=".22" />
        <image className="rimg" href={routerImg} x="380" y="46" width="240" height="414" preserveAspectRatio="xMidYMax meet" />
        <g className="chain-l" fill="none" stroke="#0d0d0d" strokeWidth="7">
          {[
            [244.8, 209.7, 262.8, 219.7, true], [272.3, 225.2, 288.3, 229.2, false], [295.9, 228.6, 313.9, 238.6, true],
            [323.4, 244.1, 339.4, 248.1, false], [347.0, 247.5, 365.0, 257.5, true], [374.6, 262.9, 390.6, 266.9, false],
            [398.1, 266.4, 416.1, 276.4, true], [425.7, 281.8, 441.7, 285.8, false], [449.2, 285.3, 467.2, 295.3, true],
          ].map(([x, y, cx, cy, big], i) => link(x as number, y as number, 20.3, cx as number, cy as number, big as boolean, `l${i}`))}
        </g>
        <g className="chain-r" fill="none" stroke="#0d0d0d" strokeWidth="7">
          {[
            [505.6, 307.2, 523.6, 317.2, true], [534.7, 323.6, 550.7, 327.6, false], [559.9, 328.1, 577.9, 338.1, true],
            [589.0, 344.5, 605.0, 348.5, false], [614.1, 348.9, 632.1, 358.9, true], [643.3, 365.4, 659.3, 369.4, false],
            [668.4, 369.8, 686.4, 379.8, true],
          ].map(([x, y, cx, cy, big], i) => link(x as number, y as number, 21, cx as number, cy as number, big as boolean, `r${i}`))}
        </g>
        <g className="lock">
          <path d="M478 300 v-22 a20 20 0 0 1 40 0 v22" fill="none" stroke="#0d0d0d" strokeWidth="9" />
          <rect x="462" y="296" width="72" height="60" fill="#0d0d0d" />
          <rect x="456" y="290" width="72" height="60" fill="#ffe500" stroke="#0d0d0d" strokeWidth="6" />
          <circle cx="492" cy="314" r="7" fill="#0d0d0d" />
          <rect x="489" y="316" width="6" height="18" fill="#0d0d0d" />
        </g>
        <g className="tag" transform="rotate(-6 150 520)">
          <path d="M70 470 h236 l36 50 -36 50 h-236 z" fill="#0d0d0d" transform="translate(8 8)" />
          <path d="M70 470 h236 l36 50 -36 50 h-236 z" fill="#fff" stroke="#0d0d0d" strokeWidth="6" />
          <circle cx="310" cy="520" r="8" fill="#ffe500" stroke="#0d0d0d" strokeWidth="5" />
          <text x="90" y="505" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="19" fill="#0d0d0d" textLength="196" lengthAdjust="spacingAndGlyphs">MONTHS LEFT TO PAY?</text>
          <text x="88" y="556" fontFamily="Bebas Neue, Impact, sans-serif" fontSize="52" fill="#0d0d0d">{mode === "us" ? "NONE" : "ALL OF THEM"}</text>
        </g>
        <g className="live">
          <rect x="470" y="10" width="190" height="52" fill="#0d0d0d" transform="translate(6 6)" />
          <rect x="470" y="10" width="190" height="52" fill="#fff" stroke="#0d0d0d" strokeWidth="5" />
          <circle cx="498" cy="36" r="9" fill="#12a14d" />
          <text x="516" y="45" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="24" fill="#0d0d0d">Line live</text>
        </g>
      </svg>
    </div>
  );
}
