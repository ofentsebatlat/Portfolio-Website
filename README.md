# Ofentse Batlang — Personal Portfolio (Next.js App Router)

A responsive, accessible personal portfolio built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**, populated with Ofentse Batlang's CV credentials, academic/full-stack projects, and interactive demos.

## Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS 3.4 with custom design tokens in `tailwind.config.ts`
- **Typography:** `Outfit` (display) & `Inter` (UI/body) via `next/font/google`
- **Motion:** Framer Motion with full `prefers-reduced-motion` support
- **Icons:** Lucide React
- **Deployment:** Ready for Vercel and Netlify

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

### Production Build & Type Check

```bash
npm run typecheck
npm run build
npm run start
```

## Editing Portfolio Content

All text, contact links, skills, education/certifications, selected case studies, and live website builds live in a single typed file:

- `data/content.ts`

You can edit copy, add or remove projects, swap URLs, or update resume links directly in `data/content.ts` without modifying React components.

### Adding Project Screenshots & Resume PDF

1. **Project Screenshots:** Drop high-resolution PNG/WebP screenshots into `public/projects/[project-slug]/cover.png` (e.g., `public/projects/wealthiq/cover.png`) and set `image: '/projects/wealthiq/cover.png'` in `websiteWorks` inside `data/content.ts`.
2. **Resume PDF:** Export `public/Ofentse_Batlang_CV.docx` to PDF at `public/Ofentse_Batlang_CV.pdf`, then update `siteConfig.resumeUrl` and `siteConfig.resumeFilename` in `data/content.ts`.
3. **Case Study Outcomes:** Search for `[TODO]` inside `data/content.ts` to fill in additional benchmark results whenever available.

## Deploying

### Vercel
1. Import `ofentsebatlat/Portfolio-Website` in [Vercel](https://vercel.com/new).
2. Keep the default Next.js build settings and click **Deploy**.

### Netlify
1. `netlify.toml` is pre-configured with `command = "npm run build"` and `publish = ".next"`.
2. Netlify automatically attaches the OpenNext Next.js adapter on deploy.
