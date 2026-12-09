"use client";

import Link from "next/link";
import type { Lesson, Module } from "@/lib/content/types";
import { useLang } from "@/lib/i18n";
import { useProgress } from "@/lib/progress";
import { TickIcon } from "./Icons";

/* module eyebrow accent — rationed palette only */
const ACCENT_TEXT: Record<Module["accent"], string> = {
  green: "text-aqua",
  blue: "text-phosphor",
  navy: "text-mist",
  lime: "text-teal",
};

export function LessonCard({ lesson, mod, index }: { lesson: Lesson; mod: Module; index: number }) {
  const { tl, t } = useLang();
  const { isDone, hydrated } = useProgress();
  const done = hydrated && isDone(lesson.id);

  return (
    <Link
      href={`/lessons/${lesson.id}`}
      className={`card card-hover flex items-center gap-4 p-4 sm:p-5 ${done ? "border-aqua-line" : ""}`}
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md border text-sm font-medium ${
          done
            ? "border-aqua-line bg-aqua/10 text-aqua"
            : "border-line bg-deep text-silver"
        }`}
      >
        {done ? <TickIcon className="h-6 w-6" /> : <span className="font-mono">{index + 1}</span>}
      </span>
      <span className="min-w-0 flex-1">
        <span className={`block text-[11px] font-medium uppercase tracking-[0.14em] ${ACCENT_TEXT[mod.accent]}`}>
          {tl(mod.title)}
        </span>
        <span className="block truncate text-mist">{tl(lesson.title)}</span>
        <span className="block text-xs text-slate">
          ⏱ {lesson.minutes} {t("lesson.min")}
        </span>
      </span>
      <span className="arrow-btn shrink-0 text-base">↗</span>
    </Link>
  );
}
