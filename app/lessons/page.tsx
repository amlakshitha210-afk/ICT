"use client";

import { useLang } from "@/lib/i18n";
import { useProgress } from "@/lib/progress";
import { MODULES, LESSONS, lessonsOf } from "@/lib/content";
import { LessonCard } from "@/components/LessonCard";
import { ModuleIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { ParticleSphere } from "@/components/ParticleSphere";

export default function LessonsPage() {
  const { t, tl } = useLang();
  const { done } = useProgress();

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      {/* header with small orb */}
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 right-0 opacity-50">
          <ParticleSphere size={300} speed={0.7} />
        </div>
        <div className="relative">
          <p className="eyebrow">ICT · PYTHON · SQL</p>
          <h1 className="display mt-3 text-3xl sm:text-4xl">{t("ls.title")}</h1>
          <p className="mt-3 max-w-2xl text-silver">{t("ls.sub")}</p>
        </div>
      </div>

      {/* overall progress */}
      <Reveal className="mt-8">
        <div className="card p-5 sm:p-6">
          <div className="flex items-baseline justify-between">
            <span className="label">{t("ls.yourprogress")}</span>
            <span className="stat-n text-2xl">
              {done.length}
              <span className="text-slate"> / {LESSONS.length}</span>
            </span>
          </div>
          <div className="prog mt-4">
            <div style={{ width: `${(done.length / LESSONS.length) * 100}%` }} />
          </div>
          <p className="label mt-3">{t("ls.completed")}</p>
        </div>
      </Reveal>

      {MODULES.map((mod) => {
        const lessons = lessonsOf(mod.id);
        const modDone = lessons.filter((l) => done.includes(l.id)).length;
        const complete = modDone === lessons.length;
        return (
          <Reveal key={mod.id}>
            <section id={mod.id} className="mt-14 scroll-mt-24">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-line bg-deep">
                  <ModuleIcon kind={mod.icon} className="h-8 w-8" />
                </span>
                <div>
                  <h2 className="display text-2xl">{tl(mod.title)}</h2>
                  <p className="mt-0.5 text-sm text-silver">{tl(mod.desc)}</p>
                </div>
                <span
                  className={`ml-auto hidden rounded-md border px-3 py-1.5 text-xs font-medium tracking-[0.08em] sm:block ${
                    complete
                      ? "border-aqua-line bg-aqua/10 text-aqua"
                      : "border-line text-silver"
                  }`}
                >
                  {modDone}/{lessons.length} ✓
                </span>
              </div>
              <div className="mt-5 grid gap-3">
                {lessons.map((l, i) => (
                  <LessonCard key={l.id} lesson={l} mod={mod} index={i} />
                ))}
              </div>
            </section>
          </Reveal>
        );
      })}
    </div>
  );
}
