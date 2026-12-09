"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { MODULES, questionsOf } from "@/lib/content";
import { PASTPAPERS, paperOf } from "@/lib/content/pastpapers";
import {
  STRUCTURED,
  structuredOfYear,
  TOTAL_SQ_QUESTIONS,
  TOTAL_SQ_PARTS,
  SQ_XP_PER_PART,
} from "@/lib/content/structured";
import type { Q } from "@/lib/content/types";
import { useProgress } from "@/lib/progress";
import { QuizBlock } from "@/components/QuizBlock";
import { StructuredCard } from "@/components/StructuredCard";
import { ModuleIcon } from "@/components/Icons";
import { ParticleSphere } from "@/components/ParticleSphere";
import { Reveal } from "@/components/Reveal";

export default function QuizArenaPage() {
  const { t, tl } = useLang();
  const { qok } = useProgress();
  const [tab, setTab] = useState<"modules" | "past" | "structured">("modules");
  const [active, setActive] = useState<{ title: string; qs: Q[]; seed: number } | null>(null);
  const [activeSq, setActiveSq] = useState<number | null>(null);

  function startMod(modId: string) {
    // shuffle for freshness but keep ids stable for XP
    const qs = [...questionsOf(modId)].sort(() => Math.random() - 0.5);
    const mod = MODULES.find((m) => m.id === modId)!;
    setActive({ title: mod.title.en, qs, seed: Date.now() });
  }

  function startPaper(year: number) {
    const paper = paperOf(year)!;
    setActive({
      title: `A/L ICT ${year}`,
      qs: paper.questions,
      seed: Date.now(),
    });
  }

  if (active) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <button onClick={() => setActive(null)} className="nav-link text-silver hover:text-platinum">
          ← {t("qa.title")}
        </button>
        <h1 className="display mt-3 text-2xl">{active.title}</h1>
        <QuizBlock
          key={active.seed}
          questions={active.qs}
          title={active.title}
        />
      </div>
    );
  }

  // ---- structured year view ------------------------------------------------
  if (tab === "structured" && activeSq !== null) {
    const year = activeSq;
    const sqs = structuredOfYear(year);
    const partIds = sqs.flatMap((q) => q.parts.map((_, i) => `${q.id}-${i}`));
    const doneCount = partIds.filter((id) => qok.includes(id)).length;
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <button
          onClick={() => setActiveSq(null)}
          className="nav-link text-silver hover:text-platinum"
        >
          ← {t("qa.title")}
        </button>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <h1 className="display text-2xl sm:text-3xl">A/L ICT {year}</h1>
          <span className="chip chip-on">{t("sq.yearTag")}</span>
        </div>
        <p className="mt-1 text-sm text-silver">{tl(paperOf(year)?.focus)}</p>

        {/* parts progress */}
        <div className="mt-4 flex items-center gap-3">
          <span className="label shrink-0">
            {doneCount} / {partIds.length} {t("sq.parts")} ✓
          </span>
          <div className="prog flex-1">
            <div style={{ width: `${partIds.length ? (doneCount / partIds.length) * 100 : 0}%` }} />
          </div>
        </div>

        <div>
          {sqs.map((sq, i) => (
            <StructuredCard key={sq.id} sq={sq} index={i} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      {/* header with small orb */}
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 right-4 opacity-50">
          <ParticleSphere size={280} speed={0.8} />
        </div>
        <div className="relative">
          <p className="eyebrow">+10 XP / QUESTION · +{SQ_XP_PER_PART} XP / PART</p>
          <h1 className="display mt-3 text-3xl sm:text-4xl">🏆 {t("qa.title")}</h1>
          <p className="mt-3 max-w-2xl text-silver">{t("qa.sub")}</p>
        </div>
      </div>

      {/* mode tabs */}
      <div className="mt-8 flex flex-wrap gap-2">
        <button
          onClick={() => setTab("modules")}
          className={`chip ${tab === "modules" ? "chip-on" : ""}`}
        >
          ⚡ {t("qa.tab.modules")}
        </button>
        <button
          onClick={() => setTab("past")}
          className={`chip ${tab === "past" ? "chip-on" : ""}`}
        >
          📄 {t("qa.tab.past")}
        </button>
        <button
          onClick={() => setTab("structured")}
          className={`chip ${tab === "structured" ? "chip-on" : ""}`}
        >
          ✍️ {t("qa.tab.structured")}
        </button>
      </div>

      {tab === "modules" ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {MODULES.map((m, i) => (
            <Reveal key={m.id} delay={i * 90}>
              <div
                onClick={() => startMod(m.id)}
                className="card card-hover flex cursor-pointer items-center gap-4 p-6"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border border-line bg-deep">
                  <ModuleIcon kind={m.icon} className="h-10 w-10" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="display block text-xl">{tl(m.title)}</span>
                  <span className="mt-1 block text-xs font-medium tracking-[0.08em] text-slate">
                    {questionsOf(m.id).length} {t("stat.questions")} · +10 XP
                  </span>
                </span>
                <span className="arrow-btn">↗</span>
              </div>
            </Reveal>
          ))}
        </div>
      ) : tab === "past" ? (
        <div className="mt-8">
          <Reveal>
            <div className="card-deep p-8 sm:p-10">
              <p className="eyebrow">{t("pp.eyebrow")}</p>
              <h2 className="display mt-3 text-2xl sm:text-3xl">{t("pp.title")}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-silver">{t("pp.sub")}</p>
            </div>
          </Reveal>
          <div className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {PASTPAPERS.map((p, i) => (
              <Reveal key={p.year} delay={i * 45}>
                <button
                  onClick={() => startPaper(p.year)}
                  className="card card-hover group block w-full p-6 text-left"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="stat-n text-3xl">{p.year}</span>
                    <span className="arrow-btn">↗</span>
                  </div>
                  <p className="mt-4 text-xs font-medium text-silver">{tl(p.focus)}</p>
                  <p className="label mt-3 transition-colors group-hover:text-aqua">
                    {t("pp.card")}
                  </p>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-8">
          <Reveal>
            <div className="card-deep p-8 sm:p-10">
              <p className="eyebrow">{t("sq.eyebrow")}</p>
              <h2 className="display mt-3 text-2xl sm:text-3xl">{t("sq.title")}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-silver">{t("sq.sub")}</p>
              <p className="label mt-4">
                {TOTAL_SQ_QUESTIONS} {t("sq.qCount")} · {TOTAL_SQ_PARTS} {t("sq.parts")} · +
                {SQ_XP_PER_PART} XP / {t("sq.part")}
              </p>
            </div>
          </Reveal>
          <div className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {PASTPAPERS.map((p, i) => {
              const yearSqs = structuredOfYear(p.year);
              const partIds = yearSqs.flatMap((q) => q.parts.map((_, j) => `${q.id}-${j}`));
              const doneCount = partIds.filter((id) => qok.includes(id)).length;
              return (
                <Reveal key={p.year} delay={i * 45}>
                  <button
                    onClick={() => setActiveSq(p.year)}
                    className="card card-hover group block w-full p-6 text-left"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="stat-n text-3xl">{p.year}</span>
                      <span className="arrow-btn">↗</span>
                    </div>
                    <p className="mt-4 text-xs font-medium text-silver">{tl(p.focus)}</p>
                    <p className="label mt-3 transition-colors group-hover:text-aqua">
                      {doneCount > 0
                        ? `${doneCount}/${partIds.length} ✓ · ${t("sq.card")}`
                        : t("sq.card")}
                    </p>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
