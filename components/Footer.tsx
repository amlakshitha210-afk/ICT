"use client";

import Link from "next/link";
import { useLang, LANGS, type Lang } from "@/lib/i18n";
import { useTheme, THEMES, type Theme } from "@/lib/theme";
import { SnakeLogo } from "./Mascot";

export function Footer() {
  const { lang, setLang, t } = useLang();
  const { theme, setTheme } = useTheme();

  return (
    <footer className="relative mt-20 border-t border-line bg-deep">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <SnakeLogo className="h-8 w-8 wiggle-hover" />
            <div>
              <span className="display text-lg tracking-tight">
                ICT<span className="text-aqua">CodeLab</span>
              </span>
              <p className="label mt-0.5 text-[10px] text-slate">
                By Design Prose Studio
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap gap-6">
            <Link href="/lessons" className="nav-link text-silver hover:text-platinum">
              {t("nav.lessons")}
            </Link>
            <Link href="/quiz" className="nav-link text-silver hover:text-platinum">
              {t("nav.quiz")}
            </Link>
            <Link href="/glossary" className="nav-link text-silver hover:text-platinum">
              {t("nav.glossary")}
            </Link>
          </nav>
        </div>

        {/* language pills */}
        <div className="mt-10 flex flex-wrap items-center gap-2">
          <span className="label mr-1">{t("ft.langs")}:</span>
          {LANGS.map((l: { code: Lang; short: string; native: string }) => (
            <button
              key={l.code}
              onClick={() => setLang(l.code)}
              className={`chip ${lang === l.code ? "chip-on" : ""}`}
            >
              {l.native}
            </button>
          ))}
        </div>

        {/* theme picker */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="label mr-1">{t("th.label")}:</span>
          {THEMES.map((th: Theme) => (
            <button
              key={th}
              onClick={() => setTheme(th)}
              className={`chip ${theme === th ? "chip-on" : ""}`}
            >
              <span className="theme-dot" data-theme={th} />
              {t(`th.${th}`)}
            </button>
          ))}
        </div>

        {/* creator credit */}
        <div className="mt-10 flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-silver">{t("ft.tag")}</p>
          <p
            className="inline-flex flex-wrap items-center gap-x-2 rounded-md px-4 py-2.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#122b2a]"
            style={{ background: "var(--grad-aurora)", border: "1px solid var(--aurora-edge)" }}
          >
            <span className="beat">✦</span>
            {t("ft.madeByPre")}
            <a
              href="https://my-portfolio-lakshitha17.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#122b2a]/40 underline-offset-[3px] transition-opacity hover:opacity-70"
            >
              Lakshitha Amarakoon
            </a>
            {t("ft.madeByPost")}
            <span aria-hidden className="opacity-70">↗</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
