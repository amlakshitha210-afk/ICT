"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLang, LANGS, type Lang } from "@/lib/i18n";
import { useProgress, levelOf } from "@/lib/progress";
import { useTheme } from "@/lib/theme";
import { SnakeLogo } from "./Mascot";
import { BoltIcon, SunIcon, MoonIcon } from "./Icons";

export function Nav() {
  const { lang, setLang, t } = useLang();
  const { xp, hydrated } = useProgress();
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const { level } = levelOf(xp);
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/lessons", label: t("nav.lessons") },
    { href: "/quiz", label: t("nav.quiz") },
    { href: "/glossary", label: t("nav.glossary") },
  ];

  return (
    <header className="nav-shell sticky top-0 z-50 border-b border-line">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:gap-6 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <SnakeLogo className="h-8 w-8 wiggle-hover" />
          <span className="display text-base tracking-tight sm:text-lg">
            ICT<span className="text-aqua">CodeLab</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => {
            const active = pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`nav-link btn-txt ${active ? "nav-link-on text-platinum" : "text-silver hover:text-platinum"}`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {hydrated && (
            <span
              className="hidden items-center gap-1.5 rounded-md border border-line bg-kelp px-3 py-1.5 text-sm font-medium text-platinum sm:inline-flex"
              title={`${t("misc.level")} ${level.name[lang]}`}
            >
              <BoltIcon className="h-4 w-4" />
              <span key={xp} className="bump">
                {xp}
              </span>
            </span>
          )}

          <div className="flex items-center gap-0.5 rounded-md border border-line p-0.5">
            {LANGS.map((l: { code: Lang; short: string; native: string }) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className={`btn-txt rounded-[5px] px-2 py-1.5 text-xs font-medium transition-all sm:px-2.5 sm:text-[13px] ${
                  lang === l.code
                    ? "bg-kelp-up text-platinum"
                    : "text-silver hover:text-platinum"
                }`}
                title={l.native}
              >
                {l.short}
              </button>
            ))}
          </div>

          {/* theme toggle — dark ⇄ light */}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-line text-silver transition-colors hover:border-aqua-line hover:text-platinum"
            title={theme === "dark" ? t("th.light") : t("th.dark")}
            aria-label={theme === "dark" ? t("th.light") : t("th.dark")}
          >
            <span key={theme} className="pop-in">
              {theme === "dark" ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
            </span>
          </button>

          {/* mobile menu */}
          <button
            onClick={() => setOpen((o) => !o)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-md border border-line md:hidden"
            aria-label="menu"
          >
            <span className="h-px w-4 bg-mist" />
            <span className="h-px w-4 bg-mist" />
            <span className="h-px w-4 bg-mist" />
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((l) => {
              const active = pathname.startsWith(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`nav-link ${active ? "nav-link-on text-platinum" : "text-silver"}`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
