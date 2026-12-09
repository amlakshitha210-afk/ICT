"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

const XP_KEY = "codelab.xp";
const DONE_KEY = "codelab.done";
const QOK_KEY = "codelab.qok";

export type Level = {
  min: number;
  name: { en: string; si: string; ta: string };
  emoji: string;
};

export const LEVELS: Level[] = [
  { min: 0, emoji: "🥚", name: { en: "Egg", si: "බිජුව", ta: "முட்டை" } },
  { min: 100, emoji: "🐣", name: { en: "Hatchling", si: "පැටවා", ta: "குஞ்சு" } },
  { min: 250, emoji: "🐍", name: { en: "Python Pal", si: "Python යාළුවා", ta: "Python நண்பன்" } },
  { min: 500, emoji: "🚀", name: { en: "Code Explorer", si: "කේත ගවේෂක", ta: "குறியீட்டு ஆய்வாளர்" } },
  { min: 1000, emoji: "👑", name: { en: "Python Pro", si: "Python ප්‍රවීණ", ta: "Python வல்லுநர்" } },
];

export function levelOf(xp: number) {
  let idx = 0;
  for (let i = 0; i < LEVELS.length; i++) if (xp >= LEVELS[i].min) idx = i;
  return { index: idx, level: LEVELS[idx], next: LEVELS[idx + 1] };
}

type Ctx = {
  xp: number;
  done: string[];
  qok: string[];
  hydrated: boolean;
  toast: string | null;
  addXp: (n: number, why?: string) => void;
  markDone: (id: string) => void;
  markQok: (qid: string) => boolean; // returns true if first time
  isDone: (id: string) => boolean;
  reset: () => void;
};

const ProgCtx = createContext<Ctx>({
  xp: 0,
  done: [],
  qok: [],
  hydrated: false,
  toast: null,
  addXp: () => {},
  markDone: () => {},
  markQok: () => false,
  isDone: () => false,
  reset: () => {},
});

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [xp, setXp] = useState(0);
  const [done, setDone] = useState<string[]>([]);
  const [qok, setQok] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  // synchronous mirror of qok — markQok must return the right value
  // immediately, without relying on state-updater timing
  const qokRef = useRef<string[]>([]);

  useEffect(() => {
    setXp(Number(window.localStorage.getItem(XP_KEY) ?? 0));
    try {
      setDone(JSON.parse(window.localStorage.getItem(DONE_KEY) ?? "[]"));
    } catch {
      setDone([]);
    }
    try {
      const q = JSON.parse(window.localStorage.getItem(QOK_KEY) ?? "[]");
      setQok(q);
      qokRef.current = q;
    } catch {
      setQok([]);
    }
    setHydrated(true);
  }, []);

  const flashToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2200);
  }, []);

  const addXp = useCallback(
    (n: number, why?: string) => {
      setXp((prev) => {
        const next = prev + n;
        window.localStorage.setItem(XP_KEY, String(next));
        return next;
      });
      flashToast(`+${n} XP${why ? " · " + why : ""}`);
    },
    [flashToast]
  );

  const markDone = useCallback((id: string) => {
    setDone((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      window.localStorage.setItem(DONE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const markQok = useCallback((qid: string) => {
    if (qokRef.current.includes(qid)) return false;
    qokRef.current = [...qokRef.current, qid];
    window.localStorage.setItem(QOK_KEY, JSON.stringify(qokRef.current));
    setQok(qokRef.current);
    return true;
  }, []);

  const isDone = useCallback((id: string) => done.includes(id), [done]);

  const reset = useCallback(() => {
    window.localStorage.removeItem(XP_KEY);
    window.localStorage.removeItem(DONE_KEY);
    window.localStorage.removeItem(QOK_KEY);
    setXp(0);
    setDone([]);
    setQok([]);
  }, []);

  return (
    <ProgCtx.Provider
      value={{ xp, done, qok, hydrated, toast, addXp, markDone, markQok, isDone, reset }}
    >
      {children}
      {toast && <div className="toast">{toast}</div>}
    </ProgCtx.Provider>
  );
}

export function useProgress() {
  return useContext(ProgCtx);
}
