"use client";

import { useMemo, useState } from "react";
import { useLang } from "@/lib/i18n";
import { GLOSSARY } from "@/lib/glossary";
import { Reveal } from "@/components/Reveal";

export default function GlossaryPage() {
  const { t, lang } = useLang();
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return GLOSSARY;
    return GLOSSARY.filter((g) =>
      [g.term, g.si, g.ta, g.def.en, g.def.si, g.def.ta].some((s) => s.toLowerCase().includes(needle))
    );
  }, [q]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <p className="eyebrow">{GLOSSARY.length} {t("gl.terms")}</p>
      <h1 className="display mt-3 text-3xl sm:text-4xl">📖 {t("gl.title")}</h1>
      <p className="mt-3 max-w-2xl text-silver">{t("gl.sub")}</p>

      <input
        className="input mt-8"
        placeholder={t("gl.search")}
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />

      <Reveal className="mt-6">
        <div className="card overflow-hidden">
          <div className="grid grid-cols-[1fr_2fr] gap-x-4 border-b border-line bg-deep px-4 py-4 sm:px-6">
            <span className="label">{t("gl.term")}</span>
            <span className="label">{t("gl.meaning")}</span>
          </div>
          {filtered.map((g) => (
            <div key={g.term} className="row-line grid grid-cols-[1fr_2fr] gap-x-4 px-4 py-4 sm:px-6">
              {/* only the selected language — never all three at once */}
              <div>
                <p className="font-mono text-sm font-medium text-aqua">{g.term}</p>
                {lang !== "en" && (
                  <p className="mt-2 text-sm text-mist">{lang === "si" ? g.si : g.ta}</p>
                )}
              </div>
              <div>
                <p className="text-sm leading-relaxed text-silver">{g.def[lang]}</p>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="px-6 py-12 text-center text-sm text-slate">🤷 {t("py.empty")}</div>
          )}
        </div>
      </Reveal>
    </div>
  );
}
