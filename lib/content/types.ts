import type { LText } from "../i18n";

export type ModuleAccent = "green" | "blue" | "navy" | "lime";
export type ModuleIcon = "snake" | "braces" | "flow" | "db";

export type Module = {
  id: string;
  accent: ModuleAccent;
  icon: ModuleIcon;
  title: LText;
  desc: LText;
};

export type Section = {
  h: LText;
  body: LText;
  code?: string;
  codeLang?: "python" | "sql" | "pseudo";
  out?: string;
};

export type Mistake = {
  bad: string;
  good: string;
  why: LText;
};

export type Q = {
  id: string;
  q: LText;
  options: LText[];
  a: number; // index of correct option
  why: LText;
};

export type Lesson = {
  id: string;
  mod: string;
  title: LText;
  minutes: number;
  intro: LText;
  sections: Section[];
  mistakes: Mistake[];
  quiz: Q[];
  playground?: string;
};
