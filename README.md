# ICT CodeLab — A/L Python · සිංහල · தமிழ்

A free trilingual (Sinhala / English / Tamil) ICT learning site for Sri Lankan
A/L students: Python basics & advanced, algorithms & flowcharts, SQL, a
browser-based Python playground (Pyodide), quizzes with XP, a past-paper
vault (2016–2026) and a searchable ICT glossary.

**Design:** "Auros" — abyssal dark-teal surfaces, aurora gradient CTAs,
lavender-phosphor statistics, Inter + Abhaya Libre (Sinhala) + Noto Sans
Tamil + JetBrains Mono. Five selectable themes (Abyss · Midnight · Ocean ·
Grape · Sunset).

**By Design Prose Studio. Developed by [Lakshitha Amarakoon](https://my-portfolio-lakshitha17.vercel.app/).**

---

## Features

- 14 lessons across 4 modules — every line of code explained in all three languages
- 42 lesson quiz questions + 22 past-paper style questions (2016–2026, 2 per year)
- XP + levels + progress tracking (saved in the browser)
- Real Python playground running in the browser via Pyodide (nothing to install)
- 30-term trilingual ICT glossary with instant search
- Single-language display everywhere — only the selected language shows
- Five themes, saved per visitor; scroll progress bar; tilt cards; particle sphere

## Tech

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Pyodide (CDN) ·
zero database — all progress lives in `localStorage`.

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
```

## Static build (what GitHub Pages hosts)

```bash
npm run build:static   # produces ./out — a fully static site
npm run serve:static   # preview ./out locally (optional)
```

## Deploy to GitHub Pages (automatic)

1. Create a GitHub repository and push this folder:

```bash
git init
git add .
git commit -m "ICT CodeLab"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

2. On GitHub: **Settings → Pages → Source → GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) builds the static
   export and publishes it on every push to `main`.
4. Your site will be live at:
   - project repo: `https://<your-username>.github.io/<your-repo>/`
   - user site (`<username>.github.io` repo): `https://<your-username>.github.io/`

The workflow auto-detects the correct base path for both cases — nothing to
configure.

## Deploy to GitHub Pages (manual, no Actions)

```bash
npm run build:static
# then upload the contents of ./out to a gh-pages branch, or
# copy ./out into a /docs folder and enable Pages from main /docs
```

> If you build manually for a project site, set the base path first:
> `NEXT_PUBLIC_BASE_PATH=/<your-repo> npm run build:static`

## Fonts

- Sinhala: **Abhaya Libre** (Unicode) with Noto Sans Sinhala fallback
- The user-supplied `public/fonts/TharuDigitalSinhalaCooper.ttf` is a legacy
  8-bit Sinhala font: it contains no Unicode Sinhala mappings, so it cannot
  render normal Sinhala text. It is wired as the FIRST font in the Sinhala
  stack — if you replace that file with a Unicode build of the same family,
  the whole site switches to it with no code changes.
- Tamil: Noto Sans Tamil · Latin/UI: Inter · Code: JetBrains Mono

## Project structure

```
app/                 pages (home, lessons, lessons/[id], quiz, glossary)
components/          Nav, Footer, QuizBlock, CodeBlock, Playground,
                     ParticleSphere, CountUp, TiltCard, ScrollProgress …
lib/
  i18n.tsx           trilingual string dictionary + language provider
  theme.tsx          theme provider (5 themes, localStorage)
  progress.tsx       XP / levels / completion tracking
  content/           modules, lessons, quizzes, past papers (2016–2026)
  glossary.ts        30-term trilingual glossary
public/fonts/        TharuDigitalSinhalaCooper.ttf
.github/workflows/   GitHub Pages deploy workflow
```

---

Made with 🤍 for Sri Lankan A/L students. සියලු දෙනාට නොමිලේ · அனைவருக்கும் இலவசம்.
