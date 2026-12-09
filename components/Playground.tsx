"use client";

import { useRef, useState } from "react";
import { useLang } from "@/lib/i18n";

declare global {
  interface Window {
    loadPyodide?: (opts: Record<string, unknown>) => Promise<PyodideApi>;
  }
}

type PyodideApi = {
  runPythonAsync: (code: string) => Promise<unknown>;
  setStdout: (opts: { batched: (s: string) => void }) => void;
  setStderr: (opts: { batched: (s: string) => void }) => void;
};

const CDN = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";

let loadingPromise: Promise<PyodideApi> | null = null;

function loadPython(): Promise<PyodideApi> {
  if (loadingPromise) return loadingPromise;
  loadingPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = CDN;
    script.onload = async () => {
      try {
        const py = await window.loadPyodide!({ indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/" });
        resolve(py);
      } catch (e) {
        reject(e);
      }
    };
    script.onerror = () => reject(new Error("network"));
    document.head.appendChild(script);
  });
  return loadingPromise;
}

export function Playground({ initialCode }: { initialCode: string }) {
  const { t } = useLang();
  const [code, setCode] = useState(initialCode);
  const [out, setOut] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "running">("idle");
  const pyRef = useRef<PyodideApi | null>(null);

  async function run() {
    setOut("");
    if (!pyRef.current) {
      setStatus("loading");
      try {
        pyRef.current = await loadPython();
        pyRef.current.setStdout({ batched: (s: string) => setOut((o) => o + s + "\n") });
        pyRef.current.setStderr({ batched: (s: string) => setOut((o) => o + s + "\n") });
      } catch {
        setStatus("idle");
        setOut("⚠ " + t("py.loading") + " — internet connection needed. / අන්තර්ජාල සම්බන්ධතාවක් අවශ්‍යයි. / இணைய இணைப்பு தேவை.");
        return;
      }
    }
    const py = pyRef.current;
    setStatus("running");
    try {
      await py.runPythonAsync(code);
      setStatus("ready");
    } catch (e) {
      setOut((o) => o + String(e).replace(/^Traceback[\s\S]*? /, "").split("\n").slice(-3).join("\n"));
      setStatus("ready");
    }
  }

  function reset() {
    setCode(initialCode);
    setOut("");
  }

  const runDisabled = status === "running" || status === "loading";

  return (
    <div className="card my-4 p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="eyebrow">🐍 {t("lesson.playground")}</span>
        {status === "ready" && <span className="text-xs font-medium text-aqua">● {t("py.ready")}</span>}
      </div>
      <p className="mt-1 text-sm text-silver">{t("lesson.pgsub")}</p>

      <div className="code mt-3">
        <textarea
          className="code-edit"
          spellCheck={false}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          rows={Math.min(Math.max(code.split("\n").length, 8), 26)}
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button className="btn btn-aurora btn-sm" onClick={run} disabled={runDisabled}>
          {status === "loading" ? t("py.loading") : status === "running" ? "…" : t("py.run")}
        </button>
        <button className="btn btn-ghost btn-sm" onClick={reset} disabled={runDisabled}>
          ↺ {t("py.reset")}
        </button>
        {status === "loading" && (
          <span className="text-xs font-medium text-silver animate-pulse">{t("py.loading")}</span>
        )}
      </div>

      <div className="out mt-3">
        <div className="label px-4 pt-3">{t("py.out")}</div>
        <pre className="min-h-[48px]">{out || t("py.empty")}</pre>
      </div>
    </div>
  );
}
