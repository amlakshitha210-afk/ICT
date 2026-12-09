import { BoltIcon } from "./Icons";

/**
 * Bioluminescent mascot — the snake glows with the Auros teal→cyan
 * gradient and lavender-phosphor accents on the abyssal canvas.
 * Eyes / smile / tongue stay fixed for personality.
 */

const BODY_GRAD = "url(#snakeBody)";

function SnakeDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" stopColor="#00827c" />
        <stop offset="100%" stopColor="#cbfffc" />
      </linearGradient>
    </defs>
  );
}

/** Big glowing snake mascot for the hero — coiled body, friendly face. */
export function SnakeHero({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 340 270" className={className} aria-hidden>
      <SnakeDefs id="snakeBody" />
      {/* ground */}
      <ellipse cx="165" cy="244" rx="130" ry="14" fill="#003734" />

      {/* code chip floating left */}
      <g className="float-slow">
        <rect x="18" y="52" width="72" height="34" rx="6" fill="#003734" stroke="#cbfffc" strokeWidth="1.5" />
        <text x="54" y="75" textAnchor="middle" fontSize="17" fontWeight="500" fill="#cbfffc" fontFamily="var(--font-mono)">
          print()
        </text>
      </g>

      {/* XP chip floating right */}
      <g className="float-slow" style={{ animationDelay: "0.8s" }}>
        <rect x="250" y="36" width="76" height="34" rx="6" fill="#003734" stroke="rgba(250,209,255,0.6)" strokeWidth="1.5" />
        <path d="M270 42 L262 55 L268 55 L266 64 L275 51 L269 51 Z" fill="#fde9ff" />
        <text x="290" y="60" textAnchor="middle" fontSize="15" fontWeight="500" fill="#fde9ff" fontFamily="var(--font-body)">
          XP
        </text>
      </g>

      {/* tail */}
      <path d="M66 212 C 46 216, 36 228, 40 238" fill="none" stroke="#014f49" strokeWidth="30" strokeLinecap="round" />
      <path d="M66 212 C 46 216, 36 228, 40 238" fill="none" stroke={BODY_GRAD} strokeWidth="24" strokeLinecap="round" />

      {/* body coil: dark under-stroke then bioluminescent gradient */}
      <path
        d="M66 212 C 90 196, 150 200, 186 214 C 226 230, 282 222, 286 178 C 289 140, 246 122, 208 136"
        fill="none"
        stroke="#014f49"
        strokeWidth="54"
        strokeLinecap="round"
      />
      <path
        d="M66 212 C 90 196, 150 200, 186 214 C 226 230, 282 222, 286 178 C 289 140, 246 122, 208 136"
        fill="none"
        stroke={BODY_GRAD}
        strokeWidth="46"
        strokeLinecap="round"
      />
      {/* phosphor belly dashes along body */}
      <path
        d="M96 206 C 120 194, 160 196, 190 208"
        fill="none"
        stroke="#fde9ff"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray="14 16"
        opacity="0.85"
      />
      <path
        d="M226 224 C 258 226, 282 212, 284 186"
        fill="none"
        stroke="#fde9ff"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray="14 16"
        opacity="0.85"
      />

      {/* neck + head bob gently */}
      <g className="head-bob">
        <path d="M198 136 L 212 96" stroke={BODY_GRAD} strokeWidth="40" strokeLinecap="round" fill="none" />

        {/* head */}
        <ellipse cx="212" cy="88" rx="46" ry="40" fill={BODY_GRAD} />
        {/* head top shine */}
        <ellipse cx="200" cy="72" rx="24" ry="12" fill="#cbfffc" opacity="0.45" />

        {/* eyes */}
        <circle cx="196" cy="80" r="14" fill="#ffffff" />
        <circle cx="228" cy="80" r="14" fill="#ffffff" />
        <circle cx="199" cy="82" r="7" fill="#012624" />
        <circle cx="231" cy="82" r="7" fill="#012624" />
        <circle cx="201.5" cy="79.5" r="2.4" fill="#ffffff" />
        <circle cx="233.5" cy="79.5" r="2.4" fill="#ffffff" />

        {/* brows */}
        <path d="M186 62 Q 196 57 206 61" stroke="#014f49" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M218 61 Q 228 57 238 62" stroke="#014f49" strokeWidth="4" fill="none" strokeLinecap="round" />

        {/* smile */}
        <path d="M196 100 Q 212 112 228 100" stroke="#012624" strokeWidth="5" fill="none" strokeLinecap="round" />

        {/* tongue (flicks) */}
        <g className="tongue">
          <path d="M212 112 q 2 12 12 14" stroke="#ff8a8a" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M224 126 q 8 2 10 -4 M224 126 q 8 6 12 2" stroke="#ff8a8a" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
      </g>

      {/* book under the coil */}
      <g>
        <rect x="98" y="228" width="56" height="12" rx="3" fill="#01312d" stroke="#cbfffc" strokeWidth="1.2" />
        <rect x="98" y="228" width="56" height="4" rx="2" fill="#edfffe" opacity="0.5" />
      </g>
    </svg>
  );
}

/** Small snake head for the logo. */
export function SnakeLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <ellipse cx="24" cy="27" rx="19" ry="17" fill="#00b3a8" />
      <ellipse cx="19" cy="20" rx="9" ry="5" fill="#cbfffc" opacity="0.5" />
      <circle cx="18" cy="25" r="6" fill="#ffffff" />
      <circle cx="30" cy="25" r="6" fill="#ffffff" />
      <circle cx="19.5" cy="26" r="3" fill="#012624" />
      <circle cx="31.5" cy="26" r="3" fill="#012624" />
      <path d="M18 34 Q 24 39 30 34" stroke="#012624" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <path d="M24 39 q 1 6 6 7" stroke="#ff8a8a" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** Mascot variant for quiz completion — with trophy. */
export function SnakeWin({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 220" className={className} aria-hidden>
      <SnakeDefs id="snakeBodyW" />
      <ellipse cx="150" cy="198" rx="110" ry="12" fill="#003734" />
      {/* body */}
      <path d="M70 186 C 100 172, 200 172, 230 186" fill="none" stroke="#014f49" strokeWidth="50" strokeLinecap="round" />
      <path d="M70 186 C 100 172, 200 172, 230 186" fill="none" stroke="url(#snakeBodyW)" strokeWidth="42" strokeLinecap="round" />
      <path d="M104 180 C 130 168, 170 168, 196 180" fill="none" stroke="#fde9ff" strokeWidth="7" strokeLinecap="round" strokeDasharray="12 14" opacity="0.85" />
      {/* head */}
      <ellipse cx="150" cy="120" rx="42" ry="36" fill="url(#snakeBodyW)" />
      <ellipse cx="140" cy="108" rx="18" ry="9" fill="#cbfffc" opacity="0.45" />
      <circle cx="136" cy="112" r="13" fill="#ffffff" />
      <circle cx="164" cy="112" r="13" fill="#ffffff" />
      <circle cx="138" cy="114" r="6" fill="#012624" />
      <circle cx="166" cy="114" r="6" fill="#012624" />
      {/* happy closed smile */}
      <path d="M136 132 Q 150 142 164 132" stroke="#012624" strokeWidth="5" fill="none" strokeLinecap="round" />
      {/* arms holding trophy */}
      <path d="M116 150 Q 108 166 96 164" stroke="url(#snakeBodyW)" strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M184 150 Q 192 166 204 164" stroke="url(#snakeBodyW)" strokeWidth="14" fill="none" strokeLinecap="round" />
      {/* trophy (pulses proudly) — luminous phosphor */}
      <g className="trophy-beat">
        <rect x="132" y="26" width="36" height="30" rx="6" fill="#fde9ff" stroke="#cbfffc" strokeWidth="2" />
        <path d="M132 34 h-12 a10 10 0 0 0 12 14 M168 34 h12 a10 10 0 0 1 -12 14" fill="none" stroke="#cbfffc" strokeWidth="2" />
        <rect x="142" y="56" width="16" height="10" fill="#cbfffc" />
        <rect x="134" y="66" width="32" height="8" rx="3" fill="#fde9ff" stroke="#cbfffc" strokeWidth="1.5" />
        <path d="M146 34 l2.4 5 5.4 0.8 -4 3.8 1 5.4 -4.8 -2.6 -4.8 2.6 1 -5.4 -4 -3.8 5.4 -0.8 Z" fill="#012624" />
      </g>
      {/* sparkles */}
      <path d="M96 30 l4 8 8 4 -8 4 -4 8 -4 -8 -8 -4 8 -4 Z" fill="#cbfffc" className="sparkle" />
      <path d="M210 60 l3 6 6 3 -6 3 -3 6 -3 -6 -6 -3 6 -3 Z" fill="#fde9ff" className="sparkle sparkle-late" />
    </svg>
  );
}

/** Small sad-ish snake for wrong answers / empty states. */
export function SnakeStudy({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 220" className={className} aria-hidden>
      <SnakeDefs id="snakeBodyS" />
      <ellipse cx="150" cy="198" rx="105" ry="12" fill="#003734" />
      <path d="M70 186 C 100 172, 200 172, 230 186" fill="none" stroke="#014f49" strokeWidth="50" strokeLinecap="round" />
      <path d="M70 186 C 100 172, 200 172, 230 186" fill="none" stroke="url(#snakeBodyS)" strokeWidth="42" strokeLinecap="round" />
      <ellipse cx="150" cy="120" rx="42" ry="36" fill="url(#snakeBodyS)" />
      {/* book in front */}
      <rect x="118" y="120" width="64" height="34" rx="6" fill="#01312d" stroke="#cbfffc" strokeWidth="2" />
      <path d="M150 120 V 154" stroke="#cbfffc" strokeWidth="2" fill="none" />
      <path d="M126 132 h16 M126 142 h16 M158 132 h16 M158 142 h16" stroke="#edfffe" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6" />
      {/* eyes looking at book */}
      <circle cx="140" cy="102" r="12" fill="#ffffff" />
      <circle cx="166" cy="102" r="12" fill="#ffffff" />
      <circle cx="141" cy="106" r="5" fill="#012624" />
      <circle cx="165" cy="106" r="5" fill="#012624" />
      <path d="M132 84 Q 140 79 148 83" stroke="#014f49" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M158 83 Q 166 79 174 84" stroke="#014f49" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M144 126 Q 150 130 156 126" stroke="#012624" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** XP bolt chip */
export function XpChip({ xp }: { xp: number }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-aqua-line bg-kelp px-3 py-1.5 text-sm font-medium text-phosphor">
      <BoltIcon className="h-4 w-4" />
      {xp} XP
    </span>
  );
}
