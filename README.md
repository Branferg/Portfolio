# Product Designer Portfolio

A modern, animated portfolio site built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## ✏️ How to Edit Your Content

> **You only need to touch two files to update everything on the site.**

### 1. Personal info, skills & metrics — `src/content/site.ts`

Open this file and change:

| Field | What it controls |
|---|---|
| `name` | Your name (shown in nav, hero, footer) |
| `role` | Job title under your name |
| `tagline` | One-line positioning statement |
| `email` | Email in footer and contact page |
| `location` | Shown in About block |
| `links.*` | LinkedIn, Dribbble, Twitter, resume PDF path |
| `seo.*` | Page title, description, OpenGraph image |
| `metrics[]` | The 5 numbers in the "Outcomes" strip |
| `aboutShort` | Short paragraph on homepage |
| `aboutLong[]` | Full paragraphs on the About page |
| `skills[]` | Skill tags on About page |
| `principles[]` | The 3 "How I work" cards |

### 2. Case studies — `src/content/case-studies.ts`

Each entry in the `caseStudies` array is one case study. Fields:

| Field | What it controls |
|---|---|
| `slug` | URL path: `/work/your-slug` |
| `title` | Card + page heading |
| `summary` | Short text shown on cards |
| `tags` | Filter tags on /work page |
| `featured: true` | Show on homepage |
| `coverImage` | Card + hero image (URL or `/case-studies/slug/image.jpg`) |
| `problem` | Problem statement paragraph |
| `constraints[]` | Bulleted constraints list |
| `approach[]` | Timeline sections with heading, body, bullets, image |
| `keyDecisions[]` | Numbered decision bullets |
| `screens[]` | `{ src, alt, caption }` image grid |
| `metrics[]` | Outcome numbers |
| `whatNext` | What I'd do next paragraph |

**To add a new case study:** copy one object in the array, change the `slug`, fill in your content, and set `featured: true` if you want it on the homepage (only the first 3 featured ones appear).

### 3. Replace the resume PDF

Drop your PDF into `/public/` and update `links.resume` in `site.ts`:
```
links: {
  resume: "/your-resume.pdf",
}
```

### 4. Add real images

Place images in `public/case-studies/[slug]/`:
```
public/
  case-studies/
    onboarding-redesign/
      cover.jpg
      screen-1.jpg
```

Then reference them in `case-studies.ts`:
```ts
coverImage: "/case-studies/onboarding-redesign/cover.jpg",
```

---

## 🎨 Switching Color Palette

**Palette A (default): Warm Systems** — light base, indigo accent.

**Palette B: Electric Ink** — dark base, lime accent.

To switch, open `src/app/layout.tsx` and change:
```tsx
<html lang="en" suppressHydrationWarning>
```
to:
```tsx
<html lang="en" className="palette-b" suppressHydrationWarning>
```

---

## 🚀 Running Locally

### Prerequisites
- Node.js 18+ (you have v22 ✓)
- Git 2.x (you have 2.43 ✓)

### Commands
```bash
# Install dependencies (already done)
npm install

# Start development server
npm run dev
# → Open http://localhost:3000

# Build for production (test before deploying)
npm run build

# Preview the production build
npm run start
```

---

## ☁️ Deploying to Vercel

### Step 1 — Push to GitHub

```bash
# If you haven't already, create a repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git branch -M main
git push -u origin main
```

### Step 2 — Connect to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **"Add New Project"**
3. Import your `portfolio` repository
4. Leave all settings as default (Vercel auto-detects Next.js)
5. Click **"Deploy"**

### Step 3 — Add your custom domain (optional)

1. In your Vercel project → **Settings → Domains**
2. Add your domain (e.g., `alexmorgan.design`)
3. Follow the DNS instructions Vercel provides

### Step 4 — Auto-deployments

From now on, every `git push` to `main` triggers a new deployment automatically.

---

## 📁 Project Structure

```
src/
  app/
    page.tsx          ← Homepage
    work/
      page.tsx        ← /work (case study grid)
      [slug]/
        page.tsx      ← /work/slug (case study detail)
    about/page.tsx    ← /about
    contact/page.tsx  ← /contact
    layout.tsx        ← Root layout (Nav + Footer)
    globals.css       ← All CSS variables, fonts, animations
  components/
    layout/           ← Nav, Footer, PageWrapper, DarkModeToggle
    sections/         ← Hero, FeaturedWork, ProofStrip, AboutBlock, CaseStudyTimeline
    ui/               ← Button, Tag, CaseStudyCard, ScrollReveal
  content/
    site.ts           ← ✏️ Edit your info here
    case-studies.ts   ← ✏️ Edit your work here
  hooks/
    useDarkMode.ts    ← Dark mode state
    useReducedMotion.ts ← Accessibility: respects OS setting
  lib/
    motion.ts         ← Shared Framer Motion variants
    analytics.ts      ← Analytics placeholder
public/
  resume-alex-morgan.pdf  ← Replace with your real resume
  case-studies/           ← Put your images here
```

---

## 🌗 Dark Mode

The dark mode toggle is in the top-right of the nav. It:
- Respects the OS `prefers-color-scheme` setting on first visit
- Saves preference in `localStorage`
- Uses smooth CSS transitions (no flash)

---

## ♿ Accessibility

- All interactive elements have `focus-visible` styles
- `aria-label`, `aria-current`, `role` attributes on key elements
- Animations skip/reduce when `prefers-reduced-motion: reduce` is set
- Color contrast meets WCAG 2.1 AA in both light and dark modes
