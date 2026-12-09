"use client";

import { useState } from "react";
import type { Q } from "@/lib/content/types";
import { useLang } from "@/lib/i18n";
import { useProgress } from "@/lib/progress";
import { SnakeWin, SnakeStudy } from "./Mascot";
import { Confetti } from "./Confetti";

type Phase = "asking" | "checked" | "done";

export function QuizBlock({ questions, title }: { questions: Q[]; title?: string }) {
  const { t, tl } = useLang();
  const { markQok, addXp } = useProgress();

  const [idx, setIdx] = useState(0);
  const [sel, setSel] = useState<number | null>(null);
  const [phase, setPhase] = useState<Phase>("asking");
  const [score, setScore] = useState(0);
  const [gained, setGained] = useState(0);

  const q = questions[idx];
  const correct = phase !== "asking" && sel === q.a;
  const wrong = phase !== "asking" && sel !== q.a;

  function check() {
    if (sel === null) return;
    setPhase("checked");
    if (sel === q.a) {
      setScore((s) => s + 1);
      const first = markQok(q.id);
      if (first) {
        addXp(10);
        setGained((g) => g + 10);
      }
    }
  }

  function next() {
    if (idx + 1 < questions.length) {
      setIdx(idx + 1);
      setSel(null);
      setPhase("asking");
    } else {
      setPhase("done");
    }
  }

  function retry() {
    setIdx(0);
    setSel(null);
    setScore(0);
    setGained(0);
    setPhase("asking");
  }

  if (phase === "done") {
    const perfect = score === questions.length;
    return (
      <div className="card relative mt-6 overflow-hidden p-6 text-center sm:p-10">
        {perfect && <Confetti />}
        <div className="pop-in glow mx-auto w-56 sm:w-64">{perfect ? <SnakeWin className="w-full" /> : <SnakeStudy className="w-full" />}</div>
        <h3 className="display mt-3 text-2xl sm:text-3xl">
          {perfect ? t("quiz.great") : t("quiz.complete")}
        </h3>
        <p className="mt-2 text-sm text-silver">
          {t("quiz.score")}: <span className="stat-n text-xl">{score}</span> / {questions.length}
          {gained > 0 && <span className="text-phosphor"> · +{gained} XP</span>}
        </p>
        <p className="mt-2 text-sm text-silver">{perfect ? t("quiz.nice") : t("quiz.keep")}</p>
        <div className="mt-5 flex justify-center gap-3">
          <button className="btn btn-ghost" onClick={retry}>
            ↺ {t("quiz.retry")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-6">
      {/* header */}
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="display text-xl sm:text-2xl">{title ?? t("lq.title")}</h3>
        <span className="label">
          {t("qa.qof")} {idx + 1} {t("qa.of")} {questions.length}
        </span>
      </div>
      <p className="mt-1 text-sm text-silver">{t("lq.sub")}</p>
      <div className="prog mt-3">
        <div style={{ width: `${((idx + (phase === "asking" ? 0 : 1)) / questions.length) * 100}%` }} />
      </div>

      {/* question */}
      <div className="card mt-4 p-4 sm:p-6">
        <p className="text-base text-mist sm:text-lg">{tl(q.q)}</p>
        <div className="mt-4 grid gap-3">
          {q.options.map((opt, i) => {
            let cls = "opt";
            if (phase === "asking") {
              if (sel === i) cls += " opt-sel";
            } else {
              if (i === q.a) cls += " opt-ok";
              else if (sel === i) cls += " opt-no";
            }
            return (
              <button key={i} className={cls} onClick={() => phase === "asking" && setSel(i)} disabled={phase !== "asking"}>
                <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-[5px] border border-current text-xs">
                  {String.fromCharCode(65 + i)}
                </span>
                {tl(opt)}
              </button>
            );
          })}
        </div>

        {phase !== "asking" && (
          <div
            className={`mt-4 rounded-md border p-3 text-sm ${
              correct
                ? "border-aqua-line bg-aqua/10 text-mist"
                : "border-coral-line bg-coral/10 text-mist"
            }`}
          >
            <span className={`font-semibold ${correct ? "text-aqua" : "text-coral"}`}>
              {correct ? t("quiz.correct") : t("quiz.wrong")}
            </span>{" "}
            {correct ? tl(q.why) : null}
            {!correct && (
              <>
                {t("quiz.answer")} <b>{String.fromCharCode(65 + q.a)}</b> — {tl(q.options[q.a])}. {tl(q.why)}
              </>
            )}
          </div>
        )}
      </div>

      {phase === "asking" && (
        <button className="btn btn-aurora mt-4 w-full" onClick={check} disabled={sel === null}>
          {t("quiz.check")}
        </button>
      )}

      {/* bottom banner */}
      {phase === "checked" && (
        <div className={`banner ${correct ? "banner-ok" : "banner-no"}`}>
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
            <div>
              <p className="display text-xl sm:text-2xl">
                <span className={correct ? "text-aqua" : "text-coral"}>
                  {correct ? t("quiz.correct") : t("quiz.wrong")}
                </span>
              </p>
              <p className="mt-1 text-sm text-silver">
                {correct ? (
                  <>
                    {t("quiz.nice")} <span className="text-phosphor">+10 XP</span>
                  </>
                ) : (
                  <>
                    {t("quiz.answer")} {String.fromCharCode(65 + q.a)} — {tl(q.options[q.a])}
                  </>
                )}
              </p>
            </div>
            <button className={`btn shrink-0 ${correct ? "btn-aurora" : "btn-coral"}`} onClick={next}>
              {idx + 1 < questions.length ? t("quiz.continue") : t("quiz.finish")}
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
