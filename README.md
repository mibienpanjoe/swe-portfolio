# swe-portfolio

Personal portfolio of **PARE Mibienpan Joseph** — software developer & aspiring software engineer from Burkina Faso. Built to showcase my skills, education, certifications and the projects I'm most proud of.

## Features

- **Bilingual** — static `/` (English) and `/fr/` pages, choice remembered per visitor
- **Dark / light theme** — dark by default
- **GitHub activity** — contribution heatmap fetched at build time, per-day counts on hover or tap
- **Featured projects** — real screenshots, tech chips with brand icons, GitHub + live links
- **CV download** and direct contact actions
- Plain HTML with a few inline scripts (no framework runtime), fast on slow networks
- Fully responsive, zero console errors, accessible link semantics

## Stack

| Layer | Choice |
|---|---|
| Framework | Astro (static output, TypeScript) |
| Styling | Tailwind CSS v4 |
| Fonts | Geist Sans / Mono, Instrument Serif |
| Icons | @lucide/astro + simple-icons (served as one SVG sprite) |
| Images | astro:assets (WebP, responsive sizes) |
| Deploy | Vercel |

## Structure

```
src/
├── pages/          # / (EN), /fr/, icons.svg sprite, opengraph-image.png
├── layouts/        # <head>, fonts, theme and language boot script
├── components/     # nav, hero, experience, education, projects, certifications, toolkit, footer
├── assets/images/  # banner, avatar, project covers (optimized at build)
├── styles/         # Tailwind theme, shared button/chip classes
└── lib/
    ├── content.ts  # ALL site copy — EN + FR, projects, certs, skills
    └── github.ts   # contribution heatmap fetcher (build time)
```

All text lives in `src/lib/content.ts` — edit both locales in one place, no component changes needed.

## Development

```bash
pnpm install
pnpm dev     # http://localhost:4321
pnpm build   # static site in dist/
pnpm check   # type check
```
