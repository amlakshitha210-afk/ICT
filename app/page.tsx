"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { useProgress } from "@/lib/progress";
import { MODULES, LESSONS, TOTAL_QUESTIONS } from "@/lib/content";
import { TOTAL_PP_QUESTIONS } from "@/lib/content/pastpapers";
import { TOTAL_SQ_PARTS } from "@/lib/content/structured";
import { ModuleIcon } from "@/components/Icons";
import { ParticleSphere } from "@/components/ParticleSphere";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { TiltCard } from "@/components/TiltCard";
import { ScrollProgress } from "@/components/ScrollProgress";

const TICKER = [
  "age = 17",
  "if marks >= 75:",
  'print("A/L ICT")',
  "for i in range(14):",
  "while True: learn()",
  "def pass_exam():",
  "import this",
  "xp += 10",
  "level_up()",
  "SELECT * FROM future;",
];

export default function Home() {
  const { t, tl, lang, setLang } = useLang();
  const { done, hydrated } = useProgress();
  const doneCount = done.length;

  const stats = [
    { to: LESSONS.length, suffix: "", label: t("stat.lessons") },
    { to: TOTAL_QUESTIONS + TOTAL_PP_QUESTIONS + TOTAL_SQ_PARTS, suffix: "+", label: t("stat.questions") },
    { to: 3, suffix: "", label: t("stat.langs") },
    { to: 100, suffix: "%", label: t("stat.free") },
  ];

  return (
    <>
      <ScrollProgress />

      {/* ---------------- HERO — single-language headline over the particle sphere ---------------- */}
      <section className="relative overflow-hidden px-4 pb-16 pt-20 sm:pb-20 sm:pt-28">
        <div className="pointer-events-none absolute inset-0 flex items-start justify-center opacity-70">
          <ParticleSphere size={780} speed={0.8} />
        </div>
        {/* readability vignette — edges fade back into the abyss (theme-aware) */}
        <div className="hero-vignette pointer-events-none absolute inset-0" />

        <div className="relative mx-auto max-w-3xl text-center">
          <p className="eyebrow anim-up d-1 inline-flex items-center gap-2">
            <span className="pulse-dot" />
            {t("hero.badge")}
          </p>

          {/* ONLY the selected language — nothing else */}
          <h1 className="anim-up d-2 mt-7">
            <span className="display block text-5xl tracking-tight sm:text-7xl">
              {t(`hero.line_${lang}`)}
            </span>
            <span className="head-rule mx-auto mt-4 block w-24 sm:w-32" aria-hidden />
          </h1>

          <p className="anim-up d-3 mx-auto mt-6 max-w-xl text-base leading-relaxed text-silver sm:text-lg">
            {t("hero.sub")}
          </p>

          <div className="anim-up d-4 mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/lessons" className="btn btn-aurora text-base">
              {t("hero.cta1")} →
            </Link>
            <Link href="/quiz" className="btn btn-ghost text-base">
              ⚡ {t("hero.cta2")}
            </Link>
          </div>

          {hydrated && doneCount > 0 && (
            <p className="anim-up d-5 mt-6 text-sm font-medium text-phosphor">
              ✓ {doneCount} {t("ls.completed")}
            </p>
          )}
        </div>

        {/* statistics counters — luminous count-up numbers */}
        <div className="relative mx-auto mt-16 max-w-5xl">
          <div className="grid grid-cols-2 gap-y-8 border-t border-line pt-10 sm:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`anim-up text-center ${i > 0 ? "sm:border-l sm:border-line" : ""}`}
                style={{ animationDelay: `${0.35 + i * 0.08}s` }}
              >
                <CountUp to={s.to} suffix={s.suffix} className="stat-n text-4xl sm:text-5xl" />
                <div className="label mt-3">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="anim-up d-6 relative mt-14 hidden sm:block">
          <div className="scroll-line" />
        </div>
      </section>

      {/* ---------------- CODE TICKER — terminal strip ---------------- */}
      <div className="marquee" aria-hidden>
        <div className="marquee-track">
          {[0, 1].map((half) => (
            <div key={half} className="flex shrink-0">
              {TICKER.map((c) => (
                <span key={c} className="flex items-center">
                  <code className="font-mono text-sm text-slate">{c}</code>
                  <span className="mx-8 h-1 w-1 shrink-0 rounded-full bg-aqua/40" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------------- MODULES ---------------- */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal className="text-center">
          <p className="eyebrow">{t("home.mod.eyebrow")}</p>
          <h2 className="display mt-3 text-3xl sm:text-4xl">{t("mod.title")}</h2>
          <p className="mx-auto mt-3 max-w-xl text-silver">{t("mod.sub")}</p>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {MODULES.map((m, i) => (
            <Reveal key={m.id} delay={i * 90}>
              <TiltCard>
                <Link href={`/lessons#${m.id}`} className="card card-hover group block p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border border-line bg-deep transition-colors duration-300 group-hover:border-aqua-line">
                      <ModuleIcon kind={m.icon} className="h-10 w-10" />
                    </span>
                    <span className="arrow-btn">↗</span>
                  </div>
                  <p className="mt-6 font-mono text-xs tracking-widest text-slate">
                    M·0{i + 1}
                  </p>
                  <h3 className="display mt-2 text-2xl">{tl(m.title)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-silver">{tl(m.desc)}</p>
                  <div className="mt-6 border-t border-line pt-5">
                    <span className="label transition-colors group-hover:text-aqua">
                      {LESSONS.filter((l) => l.mod === m.id).length} {t("mod.lessons")} · {t("mod.open")} →
                    </span>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- HOW IT WORKS ---------------- */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <Reveal className="text-center">
          <p className="eyebrow">{t("home.how.eyebrow")}</p>
          <h2 className="display mt-3 text-3xl sm:text-4xl">{t("how.title")}</h2>
          <p className="mx-auto mt-3 max-w-xl text-silver">{t("how.sub")}</p>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            { n: "01", h: t("how.s1.h"), b: t("how.s1.b") },
            { n: "02", h: t("how.s2.h"), b: t("how.s2.b") },
            { n: "03", h: t("how.s3.h"), b: t("how.s3.b") },
          ].map((s, i) => (
            <Reveal key={s.n} delay={i * 100}>
              <div className="card h-full p-8">
                <div className="stat-n text-4xl">{s.n}</div>
                <h3 className="display mt-4 text-xl">{s.h}</h3>
                <p className="mt-3 text-sm leading-relaxed text-silver">{s.b}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- LANGUAGES — switch live, only the selected one shows ---------------- */}
      <section className="mx-auto max-w-6xl px-4 pb-24 pt-16 sm:px-6">
        <Reveal>
          <div className="card-deep p-10 text-center sm:p-14">
            <p className="eyebrow">{t("home.lang.eyebrow")}</p>
            <h2 className="display mt-3 text-3xl sm:text-4xl">{t("lang.title")}</h2>
            <p className="mx-auto mt-3 max-w-xl text-silver">{t("lang.sub")}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <span className="label">{t("lang.try")}</span>
              <button className={`chip ${lang === "si" ? "chip-on" : ""}`} onClick={() => setLang("si")}>
                සිංහල
              </button>
              <button className={`chip ${lang === "en" ? "chip-on" : ""}`} onClick={() => setLang("en")}>
                English
              </button>
              <button className={`chip ${lang === "ta" ? "chip-on" : ""}`} onClick={() => setLang("ta")}>
                தமிழ்
              </button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
