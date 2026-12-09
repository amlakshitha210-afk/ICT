import type { ModuleIcon } from "@/lib/content/types";

/** Module glyphs in the bioluminescent palette (teal / aqua / phosphor). */
export function ModuleIcon({ kind, className }: { kind: ModuleIcon; className?: string }) {
  switch (kind) {
    case "snake":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden>
          <path
            d="M14 48 C14 34, 28 34, 34 40 C42 47, 52 44, 52 32 C52 22, 42 18, 34 22"
            fill="none"
            stroke="#014f49"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M14 48 C14 34, 28 34, 34 40 C42 47, 52 44, 52 32 C52 22, 42 18, 34 22"
            fill="none"
            stroke="#00b3a8"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <circle cx="30" cy="18" r="11" fill="#00b3a8" />
          <circle cx="26.5" cy="16" r="3.4" fill="#ffffff" />
          <circle cx="33.5" cy="16" r="3.4" fill="#ffffff" />
          <circle cx="27.4" cy="16.6" r="1.7" fill="#012624" />
          <circle cx="34.4" cy="16.6" r="1.7" fill="#012624" />
          <path d="M27 22.5 Q30 25 33 22.5" stroke="#012624" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </svg>
      );
    case "braces":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden>
          <path
            d="M24 12 C16 12, 16 22, 16 26 C16 30, 12 32, 12 32 C12 32, 16 34, 16 38 C16 42, 16 52, 24 52"
            fill="none"
            stroke="var(--color-aqua)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M40 12 C48 12, 48 22, 48 26 C48 30, 52 32, 52 32 C52 32, 48 34, 48 38 C48 42, 48 52, 40 52"
            fill="none"
            stroke="var(--color-aqua)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="32" cy="32" r="5" fill="var(--color-phosphor)" />
        </svg>
      );
    case "flow":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden>
          <rect x="20" y="6" width="24" height="10" rx="3" fill="var(--color-mist)" />
          <path d="M32 20 L46 32 L32 44 L18 32 Z" fill="#00b3a8" />
          <path d="M24 48 L24 56" stroke="var(--color-aqua)" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M21 53 L24 58 L27 53" stroke="var(--color-aqua)" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M22 33 L28 27" stroke="var(--color-aqua)" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M40 33 L34 27" stroke="var(--color-aqua)" strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "db":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden>
          <ellipse cx="32" cy="14" rx="20" ry="7" fill="var(--color-aqua)" />
          <path d="M12 14 L12 46 A20 7 0 0 0 52 46 L52 14" fill="#00b3a8" />
          <ellipse cx="32" cy="14" rx="20" ry="7" fill="var(--color-aqua)" />
          <path d="M12 24 A20 7 0 0 0 52 24" stroke="#014f49" strokeWidth="3" fill="none" />
          <path d="M12 34 A20 7 0 0 0 52 34" stroke="#014f49" strokeWidth="3" fill="none" />
        </svg>
      );
  }
}

export function BoltIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M13 2 L5 14 L11 14 L9.5 22 L19 9 L12.5 9 Z" fill="var(--color-phosphor)" />
    </svg>
  );
}

export function TickIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <circle cx="12" cy="12" r="11" fill="#00b3a8" />
      <path
        d="M6.5 12.5 L10.5 16.5 L17.5 8.5"
        stroke="#012624"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StarIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        d="M12 2 L14.9 8.6 L22 9.4 L16.6 14.2 L18.2 21.2 L12 17.6 L5.8 21.2 L7.4 14.2 L2 9.4 L9.1 8.6 Z"
        fill="var(--color-phosphor)"
      />
    </svg>
  );
}

/* theme toggle glyphs — follow the current text colour */
export function SunIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className={className}
      aria-hidden
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

export function MoonIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}
