"use client";

import { useState } from "react";
import type { StructuredQ } from "@/lib/content/structured";
import { SQ_XP_PER_PART } from "@/lib/content/structured";
import { MODULES } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { useProgress } from "@/lib/progress";
import { ModuleIcon } from "./Icons";
import { Confetti } from "./Confetti";
import { Reveal } from "./Reveal";

const PART_LABELS = ["a", "b", "c", "d", "e"];

type PartState = { val: string; status: "idle" | "ok" | "no"; revealed: boolean };

/** normalise typed answers: lowercase, unify quotes/spacing, drop edge punctuation */
function norm(s: string) {
  return s
    .toLowerCase()
    .replace(/["'`]/g, " ")
    .replace(/^[\s.,;:!()\-–—]+|[\s.,;:!()\-–—]+$/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** every keyword of the pattern must appear as a whole word in the answer */
function matches(user: string, pattern: string) {
  const u = norm(user);
  if (!u) return false;
  return pattern
    .split(/\s+/)
    .map((kw) => norm(kw))
    .filter(Boolean)
    .every((k) => {
      const esc = k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(`(^|[^\\p{L}\\p{N}])${esc}([^\\p{L}\\p{N}]|$)`, "u");
      return re.test(u);
    });
}

export function StructuredCard({ sq, index = 0 }: { sq: StructuredQ; index?: number }) {
  const { t, tl } = useLang();
  const { markQok, addXp } = useProgress();
  const mod = MODULES.find((m) => m.id === sq.mod);

  const [parts, setParts] = useState<PartState[]>(() =>
    sq.parts.map(() => ({ val: "", status: "idle" as const, revealed: false }))
  );
  const [gained, setGained] = useState(0);

  const doneCount = parts.filter((p) => p.status === "ok").length;
  const allDone = doneCount === sq.parts.length;

  function setVal(i: number, val: string) {
    setParts((prev) => prev.map((p, j) => (j === i ? { ...p, val } : p)));
  }

  function check(i: number) {
    const st = parts[i];
    const okRes = sq.parts[i].accept.some((pat) => matches(st.val, pat));
    setParts((prev) =>
      prev.map((p, j) => (j === i ? { ...p, status: okRes ? ("ok" as const) : ("no" as const) } : p))
    );
    if (okRes) {
      const first = markQok(`${sq.id}-${i}`);
      if (first && !st.revealed) {
        addXp(SQ_XP_PER_PART, t("nav.quiz"));
        setGained((g) => g + SQ_XP_PER_PART);
      }
    }
  }

  function reveal(i: number) {
    setParts((prev) => prev.map((p, j) => (j === i ? { ...p, revealed: true } : p)));
  }

  return (
    <Reveal delay={index * 80}>
      <article className="card relative mt-5 overflow-hidden p-4 sm:p-6">
        {allDone && <Confetti count={30} />}

        {/* header: year + module + marks */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="stat-n text-lg">{sq.year}</span>
          {mod && (
            <span className="inline-flex items-center gap-1.5 rounded-md border border-line bg-deep px-2.5 py-1 text-xs font-medium text-silver">
              <ModuleIcon kind={mod.icon} className="h-3.5 w-3.5" />
              {tl(mod.title)}
            </span>
          )}
          <span className="label ml-auto">
            {sq.parts.length} × {t("sq.mark")}
          </span>
        </div>

        <p className="mt-3 text-base text-mist">{tl(sq.prompt)}</p>

        {sq.scenario && (
          <pre className="mt-3 overflow-x-auto rounded-md border border-line bg-deep p-3 font-mono text-[13px] leading-relaxed text-aqua">
            {sq.scenario}
          </pre>
        )}

        {/* parts */}
        <div className="mt-4 grid gap-3">
          {sq.parts.map((part, i) => {
            const st = parts[i];
            const label = PART_LABELS[i] ?? String(i + 1);
            return (
              <div key={i} className="rounded-md border border-line bg-kelp-dim p-3 sm:p-4">
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[5px] border border-aqua-line text-xs font-semibold text-aqua">
                    {label}
                  </span>
                  <p className="min-w-0 flex-1 text-sm text-mist sm:text-[15px]">{tl(part.q)}</p>
                  <span className="label shrink-0">{t("sq.mark")}</span>
                </div>

                {st.status !== "ok" && (
                  <>
                    <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                      <input
                        className="input flex-1"
                        value={st.val}
                        onChange={(e) => setVal(i, e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && check(i)}
                        placeholder={t("sq.placeholder")}
                        aria-label={`${t("sq.part")} (${label})`}
                        autoComplete="off"
                      />
                      <button className="btn btn-ghost shrink-0" onClick={() => check(i)}>
                        {t("quiz.check")}
                      </button>
                    </div>

                    {st.status === "no" && st.val.trim() !== "" && (
                      <p className="mt-2 text-sm font-medium text-coral pop-in">✗ {t("quiz.wrong")}</p>
                    )}

                    {!st.revealed ? (
                      <button
                        onClick={() => reveal(i)}
                        className="mt-2 text-xs text-slate underline underline-offset-2 transition-colors hover:text-platinum"
                      >
                        {t("sq.show")}
                      </button>
                    ) : (
                      <div className="mt-3 rounded-md border border-line bg-deep p-3 text-sm pop-in">
                        <p>
                          <span className="label mr-1.5">{t("sq.model")}</span>
                          <code className="font-mono font-semibold text-aqua">{part.model}</code>
                        </p>
                        <p className="mt-1.5 text-silver">{tl(part.explain)}</p>
                        <p className="mt-1.5 text-xs text-slate">{t("sq.noXp")}</p>
                      </div>
                    )}
                  </>
                )}

                {st.status === "ok" && (
                  <div className="mt-3 rounded-md border border-aqua-line bg-aqua/10 p-3 text-sm text-mist pop-in">
                    <span className="font-semibold text-aqua">✓ {t("quiz.correct")}</span>
                    <span className="text-silver"> — {tl(part.explain)}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* completion strip */}
        {allDone && (
          <div className="mt-4 rounded-md border border-aqua-line bg-aqua/10 p-3 text-center text-sm text-mist pop-in">
            <b className="text-aqua">{t("sq.allDone")}</b>
            {gained > 0 && <span className="text-phosphor"> · +{gained} XP</span>}
          </div>
        )}
      </article>
    </Reveal>
  );
}
