"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "si" | "ta";
export type LText = { en: string; si: string; ta: string };

export const LANGS: { code: Lang; short: string; native: string }[] = [
  { code: "en", short: "EN", native: "English" },
  { code: "si", short: "සිං", native: "සිංහල" },
  { code: "ta", short: "தமிழ்", native: "தமிழ்" },
];

const S: Record<string, LText> = {
  // nav
  "nav.lessons": { en: "Lessons", si: "පාඩම්", ta: "பாடங்கள்" },
  "nav.quiz": { en: "Quiz Arena", si: "ප්‍රශ්නාවලිය", ta: "வினாடி வினா" },
  "nav.glossary": { en: "Glossary", si: "පාරිභාෂික වචන", ta: "கலைச்சொல் அகராதி" },

  // hero
  "hero.badge": {
    en: "100% FREE · Built for Sri Lankan A/L ICT",
    si: "සම්පූර්ණයෙන් නොමිලේ · ශ්‍රී ලංකා A/L ICT වෙනුවෙන්",
    ta: "முற்றிலும் இலவசம் · இலங்கை A/L ICT-க்காக",
  },
  "hero.line_si": { en: "අමාරු කෝඩිං ලේසියෙන්", si: "අමාරු කෝඩිං ලේසියෙන්", ta: "අමාරු කෝඩිං ලේසියෙන්" },
  "hero.line_en": { en: "Hard code, made easy.", si: "Hard code, made easy.", ta: "Hard code, made easy." },
  "hero.line_ta": { en: "கடின குறியீடு, எளிதாக!", si: "கடின குறியீடு, எளிதாக!", ta: "கடின குறியீடு, எளிதாக!" },
  "hero.sub": {
    en: "Python, algorithms, flowcharts and SQL — explained step by step in Sinhala, English and Tamil, the A/L way.",
    si: "Python, ඇල්ගොරිතම, ගලන සටහන් සහ SQL — සිංහලෙන්, ඉංග්‍රීසියෙන් සහ දෙමළෙන්, පියෙන් පියෙන් A/L විදිහට.",
    ta: "Python, அல்கோரிதம், பாய்வு வரைபடங்கள் மற்றும் SQL — சிங்களம், ஆங்கிலம் மற்றும் தமிழில், படிப்படியாக A/L முறையில்.",
  },
  "hero.cta1": { en: "Start Learning", si: "ඉගෙන ගන්න පටන් ගන්න", ta: "கற்க ஆரம்பிக்கவும்" },
  "hero.cta2": { en: "Try a Quiz", si: "ප්‍රශ්නාවලියක් කරන්න", ta: "வினாடி வினா முயற்சிக்கவும்" },

  // stats
  "stat.lessons": { en: "Lessons", si: "පාඩම්", ta: "பாடங்கள்" },
  "stat.questions": { en: "Quiz questions", si: "ප්‍රශ්න", ta: "வினாக்கள்" },
  "stat.langs": { en: "Languages", si: "භාෂා", ta: "மொழிகள்" },
  "stat.free": { en: "Free forever", si: "සැමදා නොමිලේ", ta: "என்றும் இலவசம்" },

  // modules
  "home.mod.eyebrow": { en: "Curriculum", si: "විෂය මාලාව", ta: "பாடத்திட்டம்" },
  "home.how.eyebrow": { en: "Process", si: "ක්‍රියාවලිය", ta: "செயல்முறை" },
  "home.lang.eyebrow": { en: "Languages", si: "භාෂා", ta: "மொழிகள்" },
  "mod.title": { en: "What will you learn?", si: "ඔබ ඉගෙන ගන්නේ මොනවද?", ta: "நீங்கள் கற்பது என்ன?" },
  "mod.sub": {
    en: "Four battle zones — from your first variable to your first database join.",
    si: "සටන් පෙදෙස් හතරක් — පළමු විචල්‍යයේ සිට පළමු දත්ත සම්බන්ධතාව දක්වා.",
    ta: "நான்கு போர்க்களங்கள் — முதல் மாறியிலிருந்து முதல் தரவுத்தள இணைப்பு வரை.",
  },
  "mod.lessons": { en: "lessons", si: "පාඩම්", ta: "பாடங்கள்" },
  "mod.open": { en: "Open module", si: "Module එක අරින්න", ta: "திறக்கவும்" },

  // how it works
  "how.title": { en: "Learn it. Run it. Beat it.", si: "ඉගෙන ගන්න. දුවවන්න. ජය ගන්න.", ta: "கற்றுக்கொள்ளுங்கள். இயக்குங்கள். வெல்லுங்கள்." },
  "how.sub": {
    en: "Every lesson follows the same winning loop.",
    si: "සෑම පාඩමකුත් එකම ජයග්‍රාහී රටාව අනුගමනය කරනවා.",
    ta: "ஒவ்வொரு பாடமும் அதே வெற்றி முறையைப் பின்பற்றுகிறது.",
  },
  "how.s1.h": { en: "Read the lesson", si: "පාඩම කියවන්න", ta: "பாடத்தைப் படியுங்கள்" },
  "how.s1.b": {
    en: "Every line of code explained in your language — plus the mistakes examiners love to trap you with.",
    si: "කේතයේ සෑම පේළියක්ම ඔබේ භාෂාවෙන් පැහැදිලි කරනවා — විභාගෙදි අහුවෙන සුලභ වැරදිත් එක්කම.",
    ta: "குறியீட்டின் ஒவ்வொரு வரியும் உங்கள் மொழியில் விளக்கம் — தேர்வில் அகப்படும் பொதுவான தவறுகளும் ஒன்றாக.",
  },
  "how.s2.h": { en: "Run it yourself", si: "ඔබම දුවවන්න", ta: "நீங்களே இயக்குங்கள்" },
  "how.s2.b": {
    en: "A real Python playground right in the browser. Nothing to install, nothing to set up.",
    si: "Browser එක ඇතුළෙම සැබෑ Python playground එකක්. install කිරීමක් නෑ, setup එකක් නෑ.",
    ta: "உலாவிக்குள்ளேயே உண்மையான Python playground. எதுவும் install செய்யத் தேவையில்லை.",
  },
  "how.s3.h": { en: "Quiz & earn XP", si: "ප්‍රශ්නවලින් XP හොයාගන්න", ta: "வினாக்களில் XP பெறுங்கள்" },
  "how.s3.b": {
    en: "Answer exam-style questions, collect XP, level up and track your green ticks.",
    si: "විභාග විදිහේ ප්‍රශ්නවලට උත්තර දීලා, XP එකතු කරලා, මට්ටම් උඩින් උඩින් යන්න.",
    ta: "தேர்வு முறை வினாக்களுக்கு பதிலளித்து, XP சேர்த்து, நிலைகள் ஏறுங்கள்.",
  },

  // language section
  "lang.title": { en: "Your language. Your way.", si: "ඔබේ භාෂාවෙන්ම.", ta: "உங்கள் மொழியில்." },
  "lang.sub": {
    en: "One tap switches every lesson, quiz and hint into Sinhala, English or Tamil.",
    si: "එක tap එකකින් සියලු පාඩම්, ප්‍රශ්නාවලි සහ ඉඟි සිංහල, ඉංග්‍රීසි හෝ දෙමළ වලට මාරු වෙනවා.",
    ta: "ஒரு tap-இல் எல்லா பாடங்கள், வினாடி வினாக்கள் மற்றும் குறிப்புகள் சிங்களம், ஆங்கிலம் அல்லது தமிழாக மாறும்.",
  },
  "lang.try": { en: "Try it now:", si: "දැන්ම උත්සාහ කරන්න:", ta: "இப்போதே முயற்சிக்கவும்:" },

  // lesson page
  "lesson.back": { en: "All lessons", si: "සියලු පාඩම්", ta: "எல்லா பாடங்களும்" },
  "lesson.min": { en: "min", si: "මිනි", ta: "நிமிடம்" },
  "lesson.code": { en: "Code example", si: "කේත නිදර්ශනය", ta: "குறியீட்டு எடுத்துக்காட்டு" },
  "lesson.output": { en: "Output", si: "ප්‍රතිදානය", ta: "வெளியீடு" },
  "lesson.mistakes": { en: "Common exam mistakes", si: "සුලභ විභාග වැරදි", ta: "பொதுவான தேர்வு தவறுகள்" },
  "lesson.wrong": { en: "Wrong", si: "වැරදියි", ta: "தவறு" },
  "lesson.right": { en: "Correct", si: "හරි", ta: "சரி" },
  "lesson.why": { en: "Why?", si: "ඇයි?", ta: "ஏன்?" },
  "lesson.playground": { en: "Try it yourself", si: "ඔබම උත්සාහ කරන්න", ta: "நீங்களே முயற்சிக்கவும்" },
  "lesson.pgsub": {
    en: "This is real Python running in your browser. Change the code, press Run, see what happens.",
    si: "මේක ඔබේ browser එකේ දුවන සැබෑ Python එකක්. කේතය වෙනස් කරලා Run ඔබලා බලන්න මොකද වෙන්නේ කියලා.",
    ta: "இது உங்கள் உலாவியில் இயங்கும் உண்மையான Python. குறியீட்டை மாற்றி Run அழுத்தி என்ன ஆகிறது என்று பாருங்கள்.",
  },
  "py.run": { en: "Run ▶", si: "දුවවන්න ▶", ta: "இயக்கு ▶" },
  "py.reset": { en: "Reset", si: "නැවත සකසන්න", ta: "மீட்டமை" },
  "py.loading": {
    en: "Python engine loading… first time takes a moment",
    si: "Python එන්ජිම ලෝඩ් වෙනවා… පළමු වතාවට ටිකක් වෙලා යනවා",
    ta: "Python இயந்திரம் ஏற்றப்படுகிறது… முதல் முறைக்கு நேரம் எடுக்கும்",
  },
  "py.ready": { en: "Python ready!", si: "Python සූදානම්!", ta: "Python தயார்!" },
  "py.out": { en: "Console output", si: "Console ප්‍රතිදානය", ta: "Console வெளியீடு" },
  "py.empty": {
    en: "Press Run to execute your code.",
    si: "කේතය ක්‍රියාත්මක කරන්න Run ඔබන්න.",
    ta: "குறியீட்டை இயக்க Run அழுத்துங்கள்.",
  },

  // lesson quiz
  "lq.title": { en: "Lesson quiz", si: "පාඩම් ප්‍රශ්නාවලිය", ta: "பாட வினாடி வினா" },
  "lq.sub": {
    en: "3 questions · +10 XP for every first-time correct answer",
    si: "ප්‍රශ්න 3 · පළමු වතාවට හරි උත්තරයකට XP 10 බැගින්",
    ta: "3 வினாக்கள் · முதல் முறை சரியான பதிலுக்கு +10 XP",
  },
  "quiz.check": { en: "Check", si: "පරීක්ෂා කරන්න", ta: "சரிபார்க்க" },
  "quiz.correct": { en: "Correct!", si: "නිවැරදියි!", ta: "சரியாக!" },
  "quiz.nice": { en: "Superb! Keep going.", si: "සුපිරි! දිගටම කරගෙන යන්න.", ta: "அருமை! தொடருங்கள்." },
  "quiz.wrong": { en: "Not quite…", si: "වැරදියි…", ta: "தவறு…" },
  "quiz.answer": { en: "Correct answer:", si: "නිවැරදි උත්තරය:", ta: "சரியான பதில்:" },
  "quiz.continue": { en: "Continue", si: "දිගටම", ta: "தொடர்க" },
  "quiz.finish": { en: "Finish", si: "අවසන් කරන්න", ta: "முடிக்கவும்" },
  "quiz.complete": { en: "Quiz complete!", si: "ප්‍රශ්නාවලිය අවසන්!", ta: "வினாடி வினா முடிந்தது!" },
  "quiz.score": { en: "Score", si: "ලකුණු", ta: "மதிப்பெண்" },
  "quiz.retry": { en: "Retry", si: "නැවත කරන්න", ta: "மீண்டும் முயற்சி" },
  "quiz.great": { en: "Great job!", si: "සුපිරි වැඩක්!", ta: "நன்றாகச் செய்தீர்கள்!" },
  "quiz.keep": { en: "Review the lesson and try again — you will get it!", si: "පාඩම ආයෙත් බලලා නැවත උත්සාහ කරන්න — ඔබට පුළුවන්!", ta: "பாடத்தை மீண்டும் பார்த்து முயற்சிக்கவும் — உங்களால் முடியும்!" },

  // lesson completion
  "done.cta": { en: "Complete lesson", si: "පාඩම සම්පූර්ණ කරන්න", ta: "பாடத்தை முடிக்கவும்" },
  "done.xp": { en: "+20 XP", si: "+20 XP", ta: "+20 XP" },
  "done.done": { en: "Completed", si: "සම්පූර්ණ කළා", ta: "முடிந்தது" },
  "done.next": { en: "Next lesson", si: "ඊළඟ පාඩම", ta: "அடுத்த பாடம்" },

  // lessons page
  "ls.title": { en: "All lessons", si: "සියලු පාඩම්", ta: "எல்லா பாடங்களும்" },
  "ls.sub": {
    en: "Green tick = completed. Work top to bottom — each lesson builds on the last.",
    si: "කොළ පාට tick එක = සම්පූර්ණ කළා. ඉහළේ සිට පහළට — සෑම පාඩමක්ම පස්සේ එක මත ගොඩනැගෙනවා.",
    ta: "பச்சை tick = முடிந்தது. மேலிருந்து கீழ் — ஒவ்வொரு பாடமும் முந்தையதின் மீது கட்டமைகிறது.",
  },
  "ls.yourprogress": { en: "Your progress", si: "ඔබේ ප්‍රගතිය", ta: "உங்கள் முன்னேற்றம்" },
  "ls.completed": { en: "lessons completed", si: "පාඩම් සම්පූර්ණ කළා", ta: "பாடங்கள் முடிந்தன" },

  // quiz page
  "qa.title": { en: "Quiz Arena", si: "ප්‍රශ්නාවලි පිටිය", ta: "வினாடி வினா களம்" },
  "qa.sub": {
    en: "Pick a module and prove your skills. Every first-time correct answer is +10 XP.",
    si: "Module එකක් තෝරලා ඔබේ දක්ෂතාව ඔප්පු කරන්න. පළමු වතාවට හරි උත්තරයකට XP 10 බැගින්.",
    ta: "ஒரு module தேர்ந்தெடுத்து உங்கள் திறமையை நிரூபிக்கவும். முதல் முறை சரியான பதிலுக்கு +10 XP.",
  },
  "qa.qof": { en: "Question", si: "ප්‍රශ්නය", ta: "வினா" },
  "qa.of": { en: "of", si: "/", ta: "of" },

  // glossary
  "gl.title": { en: "ICT Glossary", si: "ICT පාරිභාෂික වචන", ta: "ICT கலைச்சொல் அகராதி" },
  "gl.sub": {
    en: "Every term explained in your language — search anything.",
    si: "සෑම වචනයක්ම ඔබේ භාෂාවෙන් පැහැදිලි කරලා — ඕනෑම දෙයක් සොයන්න.",
    ta: "ஒவ்வொரு சொல்லும் உங்கள் மொழியில் விளக்கம் — எதையும் தேடுங்கள்.",
  },
  "gl.terms": { en: "Terms", si: "වචන", ta: "சொற்கள்" },
  "gl.search": { en: "Search a term…", si: "වචනයක් සොයන්න…", ta: "சொல்லைத் தேடுங்கள்…" },
  "gl.term": { en: "Term", si: "වචනය", ta: "சொல்" },
  "gl.meaning": { en: "Meaning", si: "අර්ථය", ta: "பொருள்" },

  // themes
  "th.label": { en: "Theme", si: "තේමාව", ta: "தீம்" },
  "th.dark": { en: "Dark", si: "අඳුරු", ta: "இருண்ட" },
  "th.light": { en: "Light", si: "දීප්තිමත්", ta: "ஒளி" },

  // past papers
  "qa.tab.modules": { en: "Module quizzes", si: "Module ප්‍රශ්නාවලි", ta: "தொகுதி வினாக்கள்" },
  "qa.tab.past": { en: "Past papers 2016–2026", si: "ප්‍රශ්න පත්‍ර 2016–2026", ta: "பழைய வினாத்தாள் 2016–2026" },
  "pp.eyebrow": { en: "PAST PAPER VAULT · 2016–2026", si: "ප්‍රශ්න පත්‍ර ගබඩාව · 2016–2026", ta: "பழைய வினாத்தாள் களஞ்சியம் · 2016–2026" },
  "pp.title": { en: "Eleven years of exam questions", si: "වසර එකොළහක විභාග ප්‍රශ්න", ta: "பதினொரு ஆண்டுகளின் தேர்வு வினாக்கள்" },
  "pp.sub": {
    en: "Exam-style Python, algorithm and SQL questions from the 2016–2026 A/L era. Two questions per year — pick a year and go.",
    si: "2016–2026 A/L යුගයේ Python, ඇල්ගොරිතම සහ SQL විභාග ප්‍රශ්න. වසරකට ප්‍රශ්න දෙකක් — වසරක් තෝරලා පටන් ගන්න.",
    ta: "2016–2026 A/L காலத்தின் Python, அல்கோரிதம் மற்றும் SQL தேர்வு வினாக்கள். ஆண்டுக்கு இரண்டு வினாக்கள் — ஆண்டைத் தேர்ந்தெடுத்து தொடங்குங்கள்.",
  },
  "pp.card": { en: "2 questions · +10 XP each", si: "ප්‍රශ්න 2 · එකකට XP 10", ta: "2 வினாக்கள் · ஒன்றுக்கு +10 XP" },
  "pp.year": { en: "Paper", si: "පත්‍රය", ta: "வினாத்தாள்" },

  // structured questions
  "qa.tab.structured": { en: "Structured questions", si: "ව්‍යුහගත ප්‍රශ්න", ta: "அமைப்பு வினாக்கள்" },
  "sq.eyebrow": { en: "STRUCTURED PRACTICE · 2016–2026", si: "ව්‍යුහගත අභ්‍යාස · 2016–2026", ta: "அமைப்புப் பயிற்சி · 2016–2026" },
  "sq.title": { en: "Write the answer yourself", si: "උත්තරය ඔබම ලියන්න", ta: "பதிலை நீங்களே எழுதுங்கள்" },
  "sq.sub": {
    en: "Real structured-paper style: read the scenario, type short answers in parts (a)–(c) and get them checked instantly. Every first-time correct part earns +5 XP.",
    si: "සැබෑ ව්‍යුහගත ප්‍රශ්න පත්‍ර විලාසය: තත්ත්වය කියවලා, (a)–(c) කොටස්වලට කෙටි උත්තර ලියලා ක්ෂණිකව පරීක්ෂා කරගන්න. පළමු වතාවට හරි කොටසකට XP 5 බැගින්.",
    ta: "உண்மையான structured வினாத்தாள் நடை: சூழலைப் படித்து, (a)–(c) பகுதிகளுக்குக் குறுகிய பதில்கள் எழுதி உடனடியாகச் சரிபார்க்கவும். முதல் முறை சரியான பகுதிக்கு +5 XP.",
  },
  "sq.qCount": { en: "questions", si: "ප්‍රශ්න", ta: "வினாக்கள்" },
  "sq.card": { en: "3 parts · +5 XP each", si: "කොටස් 3 · එකකට XP 5", ta: "3 பகுதிகள் · ஒன்றுக்கு +5 XP" },
  "sq.parts": { en: "parts", si: "කොටස්", ta: "பகுதிகள்" },
  "sq.part": { en: "Part", si: "කොටස", ta: "பகுதி" },
  "sq.mark": { en: "1 mark", si: "ලකුණු 1", ta: "1 மதிப்பெண்" },
  "sq.placeholder": { en: "Type your answer…", si: "ඔබේ උත්තරය මෙහි ලියන්න…", ta: "உங்கள் பதிலை இங்கே எழுதுங்கள்…" },
  "sq.show": { en: "Show answer", si: "උත්තරය පෙන්නන්න", ta: "பதிலைக் காட்டு" },
  "sq.model": { en: "Model answer:", si: "ආදර්ශ උත්තරය:", ta: "மாதிரிப் பதில்:" },
  "sq.noXp": { en: "Answer revealed — this part gives no XP.", si: "උත්තරය බලාගත් නිසා — මෙම කොටසින් XP ලැබෙන්නේ නැත.", ta: "பதில் காட்டப்பட்டது — இந்தப் பகுதிக்கு XP கிடைக்காது." },
  "sq.allDone": { en: "All parts correct!", si: "සියලු කොටස් හරි!", ta: "எல்லா பகுதிகளும் சரி!" },
  "sq.yearTag": { en: "Structured set", si: "ව්‍යුහගත සමූහය", ta: "அமைப்புத் தொகுப்பு" },

  // footer
  "ft.tag": {
    en: "Made with 🤍 for Sri Lankan A/L students.",
    si: "ශ්‍රී ලංකා A/L සිසුන් වෙනුවෙන් 🤍 වලින් හදපු එකක්.",
    ta: "இலங்கை A/L மாணவர்களுக்காக 🤍 உடன் உருவாக்கப்பட்டது.",
  },
  "ft.madeByPre": { en: "Developed by", si: "", ta: "" },
  "ft.madeByPost": {
    en: "",
    si: " විසින් නිර්මාණය කළා",
    ta: " உருவாக்கியது",
  },
  "ft.langs": { en: "Language", si: "භාෂාව", ta: "மொழி" },

  // misc
  "misc.level": { en: "Level", si: "මට්ටම", ta: "நிலை" },
  "misc.xp": { en: "XP", si: "XP", ta: "XP" },
  "misc.letsGo": { en: "Let's go!", si: "යමු!", ta: "செல்வோம்!" },
};

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: string) => string;
  tl: (x: LText | undefined) => string;
};

const LangCtx = createContext<Ctx>({
  lang: "si",
  setLang: () => {},
  t: (k) => S[k]?.si ?? k,
  tl: (x) => (x ? x.si : ""),
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("si");

  useEffect(() => {
    const saved = window.localStorage.getItem("codelab.lang") as Lang | null;
    if (saved === "en" || saved === "si" || saved === "ta") setLangState(saved);
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    window.localStorage.setItem("codelab.lang", l);
    document.documentElement.lang = l;
  }, []);

  const t = useCallback(
    (k: string) => {
      const x = S[k];
      return x ? x[lang] : k;
    },
    [lang]
  );

  const tl = useCallback((x: LText | undefined) => (x ? x[lang] : ""), [lang]);

  return <LangCtx.Provider value={{ lang, setLang, t, tl }}>{children}</LangCtx.Provider>;
}

export function useLang() {
  return useContext(LangCtx);
}
