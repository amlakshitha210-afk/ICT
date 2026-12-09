import type { Lesson, Module, Q } from "./types";
import { m1 } from "./m1-basics";
import { m2 } from "./m2-advanced";
import { m3 } from "./m3-algo";
import { m4 } from "./m4-sql";

export type { Lesson, Module, Q } from "./types";

export const MODULES: Module[] = [
  {
    id: "m1",
    accent: "green",
    icon: "snake",
    title: { en: "Python Basics", si: "Python මූලිකාංග", ta: "Python அடிப்படை" },
    desc: {
      en: "Variables, input/output, operators, if/else and loops — your first steps in code.",
      si: "විචල්‍ය, input/output, මෙහෙයුම්, if/else සහ loops — කේතවල ඔබේ පළමු පියවර.",
      ta: "மாறிகள், input/output, செயலிகள், if/else மற்றும் மடக்குகள் — குறியீட்டின் முதல் படிகள்.",
    },
  },
  {
    id: "m2",
    accent: "blue",
    icon: "braces",
    title: { en: "Python Advanced", si: "Python උසස් කොටස්", ta: "Python மேல்நிலை" },
    desc: {
      en: "Lists, dictionaries, functions and OOP — the Grade 13 toolkit.",
      si: "ලැයිස්තු, ශබ්දකෝෂ, ශ්‍රිත සහ OOP — Grade 13 tool kit එක.",
      ta: "பட்டியல்கள், அகராதிகள், சார்புகள் மற்றும் OOP — Grade 13 கருவிப்பெட்டி.",
    },
  },
  {
    id: "m3",
    accent: "navy",
    icon: "flow",
    title: { en: "Algorithms & Flowcharts", si: "ඇල්ගොරිතම සහ ගලන සටහන්", ta: "அல்கோரிதம் மற்றும் பாய்வு வரைபடம்" },
    desc: {
      en: "Pseudo code, flowchart symbols, trace tables and exam patterns.",
      si: "කල්පිත කේත, ගලන සටහන් සංකේත, trace tables සහ විභාග රටා.",
      ta: "போலி குறியீடு, பாய்வு வரைபட குறியீடுகள், trace tables மற்றும் தேர்வு முறைகள்.",
    },
  },
  {
    id: "m4",
    accent: "lime",
    icon: "db",
    title: { en: "SQL & Databases", si: "SQL සහ දත්ත ගබඩා", ta: "SQL மற்றும் தரவுத்தளம்" },
    desc: {
      en: "SELECT, WHERE, INSERT, UPDATE, DELETE and JOIN — databases demystified.",
      si: "SELECT, WHERE, INSERT, UPDATE, DELETE සහ JOIN — දත්ත ගබඩා සරල කිරීම.",
      ta: "SELECT, WHERE, INSERT, UPDATE, DELETE மற்றும் JOIN — தரவுத்தளங்கள் எளிதாக.",
    },
  },
];

export const LESSONS: Lesson[] = [...m1, ...m2, ...m3, ...m4];

export function lessonsOf(modId: string): Lesson[] {
  return LESSONS.filter((l) => l.mod === modId);
}

export function getLesson(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}

export function nextLesson(id: string): Lesson | undefined {
  const i = LESSONS.findIndex((l) => l.id === id);
  return i >= 0 && i < LESSONS.length - 1 ? LESSONS[i + 1] : undefined;
}

export function moduleOf(lessonId: string): Module | undefined {
  const l = getLesson(lessonId);
  return l ? MODULES.find((m) => m.id === l.mod) : undefined;
}

export function allQuestions(): Q[] {
  return LESSONS.flatMap((l) => l.quiz);
}

export function questionsOf(modId: string): Q[] {
  return lessonsOf(modId).flatMap((l) => l.quiz);
}

export const TOTAL_QUESTIONS = LESSONS.reduce((n, l) => n + l.quiz.length, 0);
