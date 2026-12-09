"use client";

import { useMemo, type ReactNode } from "react";
import { useLang } from "@/lib/i18n";

/* ---------- tiny tokenizer for python / sql / pseudo ---------- */

const PY_KW = new Set([
  "def", "return", "if", "elif", "else", "for", "while", "in", "break", "continue",
  "import", "from", "as", "class", "pass", "and", "or", "not", "with", "open", "try",
  "except", "lambda", "is", "del", "print", "input", "int", "float", "str", "bool",
  "len", "range", "type", "True", "False", "None", "self",
]);

const SQL_KW = new Set([
  "SELECT", "FROM", "WHERE", "INSERT", "INTO", "VALUES", "UPDATE", "SET", "DELETE",
  "JOIN", "INNER", "LEFT", "RIGHT", "ON", "ORDER", "BY", "ASC", "DESC", "GROUP",
  "CREATE", "TABLE", "DROP", "TRUNCATE", "PRIMARY", "FOREIGN", "KEY", "AND", "OR",
  "NOT", "NULL", "COUNT", "SUM", "AVG", "MAX", "MIN", "LIKE", "BETWEEN",
]);

const PSEUDO_KW = new Set([
  "START", "END", "STOP", "INPUT", "READ", "OUTPUT", "PRINT", "IF", "THEN", "ELSE",
  "ENDIF", "WHILE", "DO", "ENDWHILE", "FOR", "NEXT", "REPEAT", "UNTIL", "AND", "OR",
  "NOT", "YES", "NO", "ALGORITHM",
]);

type Tok = { t: string; c: "kw" | "str" | "num" | "com" | "bi" | "plain" };

function tokenize(code: string, lang: "python" | "sql" | "pseudo"): Tok[] {
  const toks: Tok[] = [];
  const kwSet = lang === "python" ? PY_KW : lang === "sql" ? SQL_KW : PSEUDO_KW;

  // split by lines to keep comments simple
  for (const line of code.split("\n")) {
    let rest = line;
    while (rest.length > 0) {
      // comment
      const comIdx = lang === "sql" ? rest.indexOf("--") : rest.indexOf("#");
      if (comIdx === 0) {
        toks.push({ t: rest, c: "com" });
        rest = "";
        break;
      }
      if (comIdx > 0 && lang === "sql") {
        toks.push({ t: rest.slice(0, comIdx), c: "plain" });
        toks.push({ t: rest.slice(comIdx), c: "com" });
        rest = "";
        break;
      }
      if (comIdx > 0 && rest.slice(0, comIdx).indexOf('"') === -1 && rest.slice(0, comIdx).indexOf("'") === -1) {
        toks.push({ t: rest.slice(0, comIdx), c: "plain" });
        toks.push({ t: rest.slice(comIdx), c: "com" });
        rest = "";
        break;
      }

      // string
      const sq = rest.indexOf("'");
      const dq = rest.indexOf('"');
      const strStart = [sq, dq].filter((i) => i >= 0).sort((a, b) => a - b)[0];
      if (strStart !== undefined && strStart >= 0) {
        const q = rest[strStart];
        const endIdx = rest.indexOf(q, strStart + 1);
        if (endIdx > 0) {
          if (strStart > 0) toks.push(...wordify(rest.slice(0, strStart), kwSet));
          toks.push({ t: rest.slice(strStart, endIdx + 1), c: "str" });
          rest = rest.slice(endIdx + 1);
          continue;
        }
      }

      // no string found in the rest → flush
      toks.push(...wordify(rest, kwSet));
      rest = "";
    }
    toks.push({ t: "\n", c: "plain" });
  }
  return toks;
}

function wordify(chunk: string, kwSet: Set<string>): Tok[] {
  const out: Tok[] = [];
  const re = /[A-Za-z_][A-Za-z_0-9]*|\d+(\.\d+)?|\s+|[^\sA-Za-z_0-9]+/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(chunk)) !== null) {
    const w = m[0];
    if (/^\s+$/.test(w)) out.push({ t: w, c: "plain" });
    else if (/^[A-Za-z_]/.test(w)) {
      const isKw = kwSet.has(w) || kwSet.has(w.toUpperCase());
      const isNum = false;
      if (isKw) out.push({ t: w, c: lang2(kwSet) });
      else if (isNum) out.push({ t: w, c: "num" });
      else out.push({ t: w, c: "plain" });
    } else if (/^\d/.test(w)) out.push({ t: w, c: "num" });
    else out.push({ t: w, c: "plain" });
  }
  return out;
}

function lang2(_kwSet: Set<string>): "kw" | "bi" {
  return "kw";
}

const CLASS: Record<Tok["c"], string> = {
  kw: "tok-kw",
  str: "tok-str",
  num: "tok-num",
  com: "tok-com",
  bi: "tok-bi",
  plain: "",
};

/* ---------- component ---------- */

export function CodeBlock({
  code,
  lang = "python",
  out,
}: {
  code: string;
  lang?: "python" | "sql" | "pseudo";
  out?: string;
}) {
  const { t } = useLang();
  const toks = useMemo(() => tokenize(code, lang), [code, lang]);
  const langLabel = lang === "python" ? "PYTHON" : lang === "sql" ? "SQL" : "PSEUDO CODE";

  return (
    <div className="my-4">
      <div className="code">
        <div className="code-head">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-aqua" />
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-phosphor" />
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-teal" />
          <span className="ml-2">{langLabel}</span>
          <span className="ml-auto opacity-70">{t("lesson.code")}</span>
        </div>
        <pre>
          {toks.map((tok, i) => (
            <span key={i} className={CLASS[tok.c]}>
              {tok.t}
            </span>
          ))}
        </pre>
      </div>
      {out !== undefined && (
        <div className="out mt-3">
          <div className="label px-4 pt-3">{t("lesson.output")} →</div>
          <pre>{out}</pre>
        </div>
      )}
    </div>
  );
}
