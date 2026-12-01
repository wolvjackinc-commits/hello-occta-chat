import { cn } from "@/lib/utils";

export type OllieMood = "idle" | "left" | "right" | "up" | "down" | "away" | "talk" | "deadpan" | "happy";

/* Where the pupils sit for each mood, in the 110-unit drawing. */
const LOOK: Record<OllieMood, [number, number]> = {
  idle: [0, 0],
  left: [-5, 1.5],
  right: [5, 1],
  up: [0, -5],
  down: [0, 5],
  talk: [0, 0.5],
  deadpan: [0, 4],
  away: [0, 0],
  happy: [0, 0],
};

const LABELS: Record<OllieMood, string> = {
  idle: "Ollie, OCCTA's assistant",
  left: "Ollie, looking at the postcode box",
  right: "Ollie, looking across",
  up: "Ollie, looking up at the postcode box",
  down: "Ollie, looking down",
  away: "Ollie, with his eyes shut",
  talk: "Ollie, talking",
  deadpan: "Ollie, unimpressed",
  happy: "Ollie, delighted",
};

const INK = "#0D0D0D";
const YELLOW = "#FFE600";

type Props = {
  mood?: OllieMood;
  /** Rendered width and height in px. */
  size?: number;
  /** Colour of the hard offset shadow. White reads best on black backgrounds. */
  shadowColor?: string;
  className?: string;
  /** Overrides the spoken label. */
  label?: string;
  /** Hide from screen readers when the surrounding control already names him. */
  decorative?: boolean;
  /** Turn off the idle bob and blink (they also stop for reduced motion). */
  still?: boolean;
};

/**
 * Ollie: OCCTA's assistant, drawn as the yellow "O" block from the logo, with
 * eyes. Pure SVG, so it is sharp at any size and needs no image request.
 */
export default function Ollie({
  mood = "idle",
  size = 120,
  shadowColor = INK,
  className,
  label,
  decorative = false,
  still = false,
}: Props) {
  const [dx, dy] = LOOK[mood] ?? LOOK.idle;
  const pupil = { transform: `translate(${dx}px, ${dy}px)`, transition: "transform 220ms ease" };
  const openEyes = mood !== "away" && mood !== "happy";

  return (
    <svg
      viewBox="0 0 110 110"
      width={size}
      height={size}
      className={cn("shrink-0 overflow-visible", !still && "ollie-bob", className)}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label ?? LABELS[mood]}
      aria-hidden={decorative ? true : undefined}
      focusable="false"
      data-ollie-mood={mood}
    >
      <rect x="10" y="10" width="100" height="100" fill={shadowColor} />
      <rect x="2.5" y="2.5" width="95" height="95" fill={YELLOW} stroke={INK} strokeWidth="5" />

      {openEyes && (
        <g className={still ? undefined : "ollie-blink"}>
          <rect x="17" y="24" width="26" height="26" fill="#FFFFFF" stroke={INK} strokeWidth="4" />
          <rect x="57" y="24" width="26" height="26" fill="#FFFFFF" stroke={INK} strokeWidth="4" />
          <rect x="24.5" y="31.5" width="11" height="11" fill={INK} style={pupil} />
          <rect x="64.5" y="31.5" width="11" height="11" fill={INK} style={pupil} />
          {mood === "deadpan" && (
            <>
              <rect x="19" y="26" width="22" height="10" fill={INK} />
              <rect x="59" y="26" width="22" height="10" fill={INK} />
            </>
          )}
        </g>
      )}

      {mood === "away" && (
        <>
          <rect x="15" y="35" width="30" height="5" fill={INK} />
          <rect x="55" y="35" width="30" height="5" fill={INK} />
        </>
      )}

      {mood === "happy" && (
        <>
          <path d="M18 41 Q30 26 42 41" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
          <path d="M58 41 Q70 26 82 41" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
          <path d="M36 63 Q50 82 64 63 Z" fill={INK} />
        </>
      )}

      {mood === "talk" && <circle cx="50" cy="71" r="7" fill="none" stroke={INK} strokeWidth="4.5" />}
      {mood !== "talk" && mood !== "happy" && <rect x="37" y="68" width="26" height="5" fill={INK} />}
    </svg>
  );
}
