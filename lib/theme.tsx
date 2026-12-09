"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

/** Only two themes: the signature Auros dark + a matching light mode. */
export const THEMES = ["dark", "light"] as const;
export type Theme = (typeof THEMES)[number];

const KEY = "codelab.theme";

/** old colour variants map to plain dark */
const LEGACY: Record<string, Theme> = {
  abyss: "dark",
  midnight: "dark",
  ocean: "dark",
  grape: "dark",
  sunset: "dark",
};

type Ctx = { theme: Theme; setTheme: (t: Theme) => void };

const ThemeCtx = createContext<Ctx>({ theme: "dark", setTheme: () => {} });

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark");

  useEffect(() => {
    const saved = window.localStorage.getItem(KEY) as Theme | string | null;
    if (!saved) return;
    const t = (LEGACY[saved] ?? saved) as Theme;
    if ((THEMES as readonly string[]).includes(t)) {
      setThemeState(t);
      document.documentElement.dataset.theme = t;
    }
  }, []);

  const setTheme = (t: Theme) => {
    setThemeState(t);
    window.localStorage.setItem(KEY, t);
    document.documentElement.dataset.theme = t;
  };

  return <ThemeCtx.Provider value={{ theme, setTheme }}>{children}</ThemeCtx.Provider>;
}

export const useTheme = () => useContext(ThemeCtx);
