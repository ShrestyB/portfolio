# Shresty Bohra: portfolio

A single-page personal site built with Next.js (App Router, TypeScript) and Tailwind CSS, exported as a fully static site.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Edit content

All text on the site (about, experience, projects, achievements, links) lives in one file:

```
src/content/site.ts
```

Colours are defined once in `src/app/globals.css` (light values under `:root`, dark values under `.dark`). Light mode is the default; the sun/moon button in the nav switches to dark and remembers the choice.

## Resume PDF

The "Resume" button links to `public/resume.pdf` (the public version, without a phone number). Replace that file to update it.

## Build

```bash
npm run build
```

This writes the static site into `out/`. `npm run lint` runs ESLint.

## Deploy free on Vercel

1. Push this repo to GitHub.
2. On vercel.com, choose **Add New > Project** and import the GitHub repo.
3. Framework preset: **Next.js**. No other settings are needed.
4. Deploy. Every push to `main` redeploys automatically.
