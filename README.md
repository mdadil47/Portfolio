# MD Adil — Developer Portfolio

A premium, responsive personal developer portfolio for **MD Adil**, a Computer
Science and Business Systems undergraduate at SRM Institute of Science and
Technology, Chennai.

Built with React 18+, Vite, TypeScript, Tailwind CSS, Lucide React and Framer
Motion. Includes dark/light theming, a tiered project showcase, project detail
modals, PWA support, and SEO metadata.

## Getting started

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
├── components/          # React components (Navbar, Hero, Projects, …)
├── data/
│   └── portfolio.ts     # Centralized portfolio content (single source of truth)
├── hooks/               # useTheme, useActiveSection
├── App.tsx
├── main.tsx             # Entry point + service worker registration
└── index.css            # Tailwind theme tokens, dark/light variables
```

## Updating content

All content lives in `src/data/portfolio.ts` — personal details, skills,
projects, education, certifications, volunteering, and links. Edit that one file
to keep the site up to date.

Projects are rendered dynamically from the `projects` array. Each project has a
`tier` (`featured` | `supporting` | `foundations`) that controls its visual
weight, plus `tags` used by the filter bar.

## Adding assets

See `public/assets/projects/README.md` for where to place the resume PDF and
project screenshots. Until a screenshot exists, the UI shows a clean placeholder.

## PWA

- `public/manifest.webmanifest` — app manifest
- `public/sw.js` — service worker (cache-first, offline fallback)
- `public/offline.html` — offline fallback page
- `public/icons/` — generated app icons

The service worker registers only in production builds.