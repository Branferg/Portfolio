# CLAUDE.md — Portfolio Site

Codebase guide for AI assistants working on this Next.js portfolio site.

## Project Overview

A portfolio site for a Product Designer. Built with Next.js App Router, React 19, TypeScript, Tailwind CSS 4, and Framer Motion. All content is data-driven — no CMS. Persona details are **placeholder** (Alex Morgan) and should be replaced by the real owner via the content files.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19 |
| Language | TypeScript 5 (strict) |
| Styling | Tailwind CSS 4 + CSS custom properties |
| Animations | Framer Motion 12 |
| Linting | ESLint 9 with `eslint-config-next` (core-web-vitals + typescript) |
| Fonts | Syne (display) + Inter (body) via Google Fonts |
| Package manager | npm |

## Directory Structure

```
src/
├── app/                        # Next.js App Router
│   ├── layout.tsx              # Root layout: Nav + Footer, dark-mode flash prevention, metadata
│   ├── page.tsx                # Homepage: Hero → FeaturedWork → ProofStrip → AboutBlock
│   ├── about/page.tsx          # About page
│   ├── contact/page.tsx        # Contact page
│   ├── work/
│   │   ├── page.tsx            # Case study index / gallery
│   │   └── [slug]/page.tsx     # Dynamic case study detail page (statically generated)
│   ├── not-found.tsx           # 404 page
│   ├── robots.ts               # Auto-generated robots.txt
│   ├── sitemap.ts              # Auto-generated sitemap.xml from content
│   └── globals.css             # CSS custom properties, base styles, utility classes
│
├── components/
│   ├── layout/
│   │   ├── Nav.tsx             # Fixed header with scroll-aware blur, mobile hamburger menu
│   │   ├── Footer.tsx          # Site footer
│   │   ├── PageWrapper.tsx     # Page-level wrapper with top padding for nav
│   │   └── DarkModeToggle.tsx  # Sun/moon toggle button
│   ├── sections/               # Page-section components (not reused across pages)
│   │   ├── Hero.tsx
│   │   ├── FeaturedWork.tsx
│   │   ├── ProofStrip.tsx
│   │   ├── AboutBlock.tsx
│   │   └── CaseStudyTimeline.tsx
│   └── ui/                     # Reusable primitives
│       ├── Button.tsx          # Primary / secondary / ghost variants; handles href or onClick
│       ├── CaseStudyCard.tsx   # Card used in work index and homepage featured grid
│       ├── ScrollReveal.tsx    # Intersection-observer fade-up wrapper
│       └── Tag.tsx             # Pill label for case study tags
│
├── content/                    # ★ THE ONLY PLACE TO EDIT SITE CONTENT ★
│   ├── site.ts                 # Personal info, social links, metrics, skills, bio
│   └── case-studies.ts         # All case studies; types exported from here
│
├── hooks/
│   ├── useDarkMode.ts          # localStorage + system-preference dark mode state
│   └── useReducedMotion.ts     # Reads prefers-reduced-motion media query
│
└── lib/
    ├── motion.ts               # Shared Framer Motion Variants (fadeUp, fadeIn, staggerContainer, slideIn, scaleIn, pageTransition)
    └── analytics.ts            # Analytics stub — replace with real provider

public/
├── resume-alex-morgan.pdf      # Served at /resume-alex-morgan.pdf (linked from site.ts)
└── *.svg                       # Next.js default icons; add og-image.png here for OpenGraph
```

## Content System

**All content lives in `src/content/`. Edit only these two files to customize the site.**

### `src/content/site.ts`
Exports a single `site` object with:
- Personal info: `name`, `role`, `tagline`, `email`, `location`
- Social links: `links.linkedin`, `links.dribbble`, `links.twitter`, `links.github`, `links.resume`
- SEO: `seo.title`, `seo.description`, `seo.url`, `seo.ogImage`
- Homepage metrics: `metrics[]` — array of `{ value, label }`
- Bio copy: `aboutShort` (homepage), `aboutLong[]` (about page paragraphs)
- `skills[]` and `principles[]` arrays for the About page

### `src/content/case-studies.ts`
Exports `caseStudies: CaseStudy[]` — the full case study data array.

Key `CaseStudy` fields:
- `slug` — URL path segment (`/work/[slug]`)
- `featured: boolean` — controls appearance on homepage `FeaturedWork` section
- `tags: Tag[]` — valid values: `"Discovery" | "0→1" | "AI" | "Systems" | "Mobile" | "Web" | "Research"`
- `approach: CaseStudySection[]` — rendered as an animated timeline
- `screens[]`, `metrics[]`, `keyDecisions[]` — structured content blocks

Helper exports: `featuredCaseStudies` (filtered), `allTags` (deduplicated tag list).

**To add a case study:** push a new object onto the `caseStudies` array. The slug page is statically generated via `generateStaticParams`.

**To add case study images locally:** place files at `public/case-studies/[slug]/filename.png` and reference them as `"/case-studies/[slug]/filename.png"`.

## Styling Conventions

### CSS Custom Properties (not Tailwind config)
Theming uses CSS variables defined in `globals.css`. Always use these tokens — never hardcode colors.

| Token | Purpose |
|---|---|
| `--bg` / `--bg-secondary` | Page and secondary backgrounds |
| `--surface` | Card / elevated surface backgrounds |
| `--border` | Borders and dividers |
| `--text-primary` / `--text-secondary` / `--text-muted` | Text hierarchy |
| `--accent` / `--accent-hover` / `--accent-soft` | Brand color and states |
| `--accent-rgb` | RGB triplet for `rgba()` usage |
| `--font-display` | Syne — headings, logo |
| `--font-body` | Inter — body copy, UI |
| `--nav-height` | `72px` — use for scroll offset calculations |
| `--ease-smooth` / `--ease-spring` | Easing curves |

Reference in Tailwind classes: `text-[var(--text-primary)]`, `bg-[var(--surface)]`, etc.

### Utility classes (defined in `globals.css`)
- `.section-pad` — responsive vertical section padding (`clamp(4rem, 8vw, 8rem)`)
- `.container` — max-width 1200px, responsive inline padding
- `.mesh-gradient` — animated blurred gradient blobs for hero backgrounds
- `.grain` — fixed noise texture overlay (applied to `<body>`)
- `.card-shine` — hover shimmer effect for cards

### Dark Mode
- Toggled via `useDarkMode` hook: adds/removes `.dark` class on `<html>`, persists to `localStorage`
- A flash-prevention inline script in `layout.tsx` applies `.dark` synchronously before paint
- System preference (`prefers-color-scheme: dark`) is the default when no stored preference exists
- **Alternate palette:** Adding class `palette-b` to `<html>` switches to Electric Ink (lime-on-dark). The default palette is Warm Systems (indigo).

### Two Palette Options
| Palette | Class on `<html>` | Accent color |
|---|---|---|
| Warm Systems (default) | *(none)* | Indigo `#4F46E5` |
| Electric Ink | `palette-b` | Lime `#C8FA64` on dark background |

## Animation Conventions

All motion uses **Framer Motion**. Shared variants live in `src/lib/motion.ts`:

- `fadeUp` — opacity 0→1, y 24→0 (most common scroll-reveal)
- `fadeIn` — opacity only
- `staggerContainer` — parent variant with stagger/delay for children
- `slideIn` — opacity 0→1, x -20→0
- `scaleIn` — opacity 0→1, scale 0.95→1 (spring easing)
- `pageTransition` — object (not Variants) for page-level `motion.div`

**All variants accept a `custom` prop (boolean) for reduced motion.** Pass `useReducedMotion()` result as `custom={reduced}` — variants set `duration: 0` when `true`.

**`ScrollReveal` component** wraps content in an intersection-observer trigger. Use it for any content that should animate in on scroll:
```tsx
<ScrollReveal delay={0.1}>
  <YourContent />
</ScrollReveal>
```

Never add new animations that ignore `useReducedMotion`.

## Routing

| Route | File | Notes |
|---|---|---|
| `/` | `src/app/page.tsx` | Static |
| `/work` | `src/app/work/page.tsx` | Static; lists all case studies |
| `/work/[slug]` | `src/app/work/[slug]/page.tsx` | Statically generated from `caseStudies` array |
| `/about` | `src/app/about/page.tsx` | Static |
| `/contact` | `src/app/contact/page.tsx` | Static |
| `/sitemap.xml` | `src/app/sitemap.ts` | Auto-generated |
| `/robots.txt` | `src/app/robots.ts` | Auto-generated |

## Path Alias

`@/*` maps to `src/*` (configured in `tsconfig.json`).

```ts
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
```

## Remote Image Domains

`next.config.ts` allows images from:
- `images.unsplash.com`
- `via.placeholder.com`

To allow additional domains, add entries to `remotePatterns` in `next.config.ts`.

## TypeScript

- **Strict mode enabled.** No `any` without justification.
- `"use client"` directive required for components using hooks, browser APIs, or Framer Motion interactive features.
- Server components are the default — prefer them for data-only rendering.
- The `CaseStudy`, `CaseStudySection`, `Metric`, `Tag`, and `Site` types are exported from `src/content/`.

## Development Commands

```bash
npm run dev      # Start development server (Next.js fast refresh)
npm run build    # Production build
npm run start    # Serve production build locally
npm run lint     # Run ESLint
```

There is no test suite configured. When adding tests, prefer Vitest + Testing Library.

## Accessibility Requirements

- WCAG 2.1 AA is the target (enforced in case study data as a constraint example, and throughout the component design).
- All interactive elements use `focus-visible` styles via the global `:focus-visible` rule.
- Navigation landmarks use `role="navigation"` + `aria-label`.
- Mobile menu uses `aria-expanded` + `aria-controls`.
- Images require meaningful `alt` text; decorative images use `alt=""`.
- `prefers-reduced-motion` must be respected — use `useReducedMotion()` and pass `custom={reduced}` to motion variants.

## Analytics

`src/lib/analytics.ts` exports a `trackEvent(name, props?)` stub. In development it logs to console. Replace the stub body with a real analytics call (Plausible, Fathom, Vercel Analytics, etc.) without changing the function signature.

## Common Tasks

### Customize personal info
Edit `src/content/site.ts` — every field has inline comments.

### Add a new case study
1. Append a `CaseStudy` object to `caseStudies` in `src/content/case-studies.ts`.
2. Set `featured: true` to show it on the homepage (up to ~3 featured look good).
3. Place cover/screen images in `public/case-studies/[slug]/`.
4. The route `/work/[slug]` is automatically created via `generateStaticParams`.

### Switch color palette
In `src/app/layout.tsx`, add `className="palette-b"` to the `<html>` element to use the Electric Ink dark theme. Remove the class to revert to Warm Systems (indigo light/dark).

### Add a new page
1. Create `src/app/[route]/page.tsx`.
2. Wrap content in `<PageWrapper>` for consistent nav offset.
3. Add the route to `Nav`'s `navLinks` array if it should appear in navigation.
4. Add a `sitemap` entry in `src/app/sitemap.ts`.

### Replace the resume PDF
Drop the new PDF into `public/` and update `links.resume` in `src/content/site.ts`.

### Add OpenGraph image
Place a 1200×630 PNG at `public/og-image.png`. The path is already referenced in `site.seo.ogImage`.

### Wire up analytics
Edit `src/lib/analytics.ts` and replace the stub. Then call `trackEvent()` at desired interaction points (e.g., resume download click, contact form submit).
