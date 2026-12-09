import { FM_TABLE } from "./fm-table";

/**
 * Legacy-Sinhala helper for the Tharu Digital Cooper display font.
 *
 * The uploaded TTF is a Wijesekara-legacy encoded font: it draws Sinhala
 * glyphs at Latin codepoints and has no Unicode Sinhala mapping. Rendering
 * Unicode Sinhala with it does nothing (falls through to Noto), and rendering
 * plain Latin letters with it produces Sinhala-shaped glyphs.
 *
 * Solution: split text into runs. Sinhala runs are converted Unicode -> FM
 * legacy and rendered in Cooper; everything else (Latin, Tamil, punctuation)
 * stays Unicode and renders in the normal display stack. Digits stay in the
 * Cooper run — the font keeps real (very Cooper-ish) digit shapes.
 */

// longest-match dictionary, prepared once at module load
const ENTRIES: [string, string][] = [...(FM_TABLE as readonly [string, string][])]
  .sort((a, b) => b[0].length - a[0].length);

const SINHALA = /[\u0D80-\u0DFF]/;

export type FunRun = { t: string; cooper: boolean };

function convertSinhala(text: string): string {
  let out = "";
  let i = 0;
  outer: while (i < text.length) {
    for (const [uni, legacy] of ENTRIES) {
      if (text.startsWith(uni, i)) {
        out += legacy;
        i += uni.length;
        continue outer;
      }
    }
    // unmapped letter — keep Unicode so it falls back to Noto Sinhala
    out += text[i];
    i += 1;
  }
  return out;
}

/** Split a display string into Cooper (legacy Sinhala / digits) and plain runs. */
export function funRuns(text: string): FunRun[] {
  const runs: FunRun[] = [];
  let i = 0;
  const push = (t: string, cooper: boolean) => {
    if (!t) return;
    const last = runs[runs.length - 1];
    if (last && last.cooper === cooper) last.t += t;
    else runs.push({ t, cooper });
  };
  while (i < text.length) {
    const ch = text[i];
    if (SINHALA.test(ch)) {
      // consume the whole Sinhala cluster incl. ZWJ-joined conjuncts
      let j = i + 1;
      while (j < text.length && (SINHALA.test(text[j]) || text[j] === "\u200d")) j += 1;
      push(convertSinhala(text.slice(i, j)), true);
      i = j;
    } else if (/[0-9]/.test(ch)) {
      let j = i + 1;
      while (j < text.length && /[0-9]/.test(text[j])) j += 1;
      push(text.slice(i, j), true);
      i = j;
    } else {
      let j = i + 1;
      while (j < text.length && !SINHALA.test(text[j]) && !/[0-9]/.test(text[j])) j += 1;
      push(text.slice(i, j), false);
      i = j;
    }
  }
  return runs;
}
