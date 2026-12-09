"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { useProgress } from "@/lib/progress";
import { getLesson, moduleOf, nextLesson } from "@/lib/content";
import { CodeBlock } from "@/components/CodeBlock";
import { Playground } from "@/components/Playground";
import { QuizBlock } from "@/components/QuizBlock";
import { TickIcon } from "@/components/Icons";

export default function LessonClient({ id }: { id: string }) {
  const lesson = getLesson(id);
  const { t, tl } = useLang();
  const { isDone, markDone, addXp, hydrated } = useProgress();

  if (!lesson) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <p className="stat-n text-6xl">404</p>
        <p className="display mt-4 text-2xl">🐍</p>
        <Link href="/lessons" className="btn btn-aurora mt-8">
          {t("lesson.back")}
        </Link>
      </div>
    );
  }

  const mod = moduleOf(lesson.id)!;
  const next = nextLesson(lesson.id);
  const done = hydrated && isDone(lesson.id);

  function complete() {
    if (!done) {
      markDone(lesson!.id);
      addXp(20, tl(lesson!.title));
    }
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      {/* breadcrumb */}
      <Link href="/lessons" className="nav-link text-silver hover:text-platinum">
        ← {t("lesson.back")}
      </Link>

      {/* header */}
      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip">{mod.title.en}</span>
          <span className="chip">
            ⏱ {lesson.minutes} {t("lesson.min")}
          </span>
          {done && (
            <span className="chip chip-on">
              <TickIcon className="h-4 w-4" /> {t("done.done")}
            </span>
          )}
        </div>
        <h1 className="display mt-5 text-3xl sm:text-4xl">{tl(lesson.title)}</h1>
        <p className="mt-5 text-base leading-relaxed text-silver sm:text-lg">{tl(lesson.intro)}</p>
      </header>

      {/* sections */}
      {lesson.sections.map((s, i) => (
        <section key={i} className="mt-12">
          <h2 className="display flex items-center gap-4 text-2xl">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-aqua-line bg-aqua/10 font-mono text-sm text-aqua">
              {String(i + 1).padStart(2, "0")}
            </span>
            {tl(s.h)}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-silver">{tl(s.body)}</p>
          {s.code && <CodeBlock code={s.code} lang={s.codeLang ?? "python"} out={s.out} />}
        </section>
      ))}

      {/* mistakes */}
      <section className="mt-14">
        <h2 className="display text-2xl text-coral">⚠️ {t("lesson.mistakes")}</h2>
        <div className="mt-5 grid gap-4">
          {lesson.mistakes.map((m, i) => (
            <div key={i} className="card p-4 sm:p-5">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-md border border-coral-line bg-coral/10 p-3">
                  <span className="label text-coral">❌ {t("lesson.wrong")}</span>
                  <pre className="mt-2 overflow-x-auto font-mono text-sm text-mist">{m.bad}</pre>
                </div>
                <div className="rounded-md border border-aqua-line bg-aqua/10 p-3">
                  <span className="label text-aqua">✅ {t("lesson.right")}</span>
                  <pre className="mt-2 overflow-x-auto font-mono text-sm text-mist">{m.good}</pre>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-silver">
                <span className="font-medium text-platinum">{t("lesson.why")} </span>
                {tl(m.why)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* playground */}
      {lesson.playground && <Playground initialCode={lesson.playground} />}

      {/* quiz */}
      <QuizBlock questions={lesson.quiz} />

      {/* complete + next */}
      <div className="card-deep mt-12 p-6">
        <div className="flex flex-wrap items-center gap-3">
          {done ? (
            <span className="btn btn-ghost cursor-default">
              <TickIcon className="h-5 w-5" /> {t("done.done")} · <span className="text-phosphor">+20 XP</span>
            </span>
          ) : (
            <button className="btn btn-aurora" onClick={complete}>
              🎉 {t("done.cta")}
              <span className="ml-1 rounded-[5px] bg-black/15 px-2 py-0.5 text-xs">{t("done.xp")}</span>
            </button>
          )}
          {next && (
            <Link href={`/lessons/${next.id}`} className="btn btn-ghost">
              {t("done.next")} →
            </Link>
          )}
        </div>
        {next && <p className="label mt-4">{tl(next.title)}</p>}
      </div>
    </article>
  );
}
