/**
 * ╔══════════════════════════════════════════════════════════╗
 * ║         EDIT YOUR CASE STUDIES HERE                     ║
 * ║  Add, remove, or update case studies in this array.     ║
 * ╚══════════════════════════════════════════════════════════╝
 *
 * Tags available: "Discovery" | "0→1" | "AI" | "Systems" | "Mobile" | "Web" | "Research"
 *
 * For images: place files in /public/case-studies/[slug]/
 * Reference them as "/case-studies/[slug]/filename.png"
 * Or use placeholder URLs like "https://images.unsplash.com/..."
 */

export type Tag =
  | "Discovery"
  | "0→1"
  | "AI"
  | "Systems"
  | "Mobile"
  | "Web"
  | "Research";

export interface Metric {
  value: string;
  label: string;
}

export interface CaseStudySection {
  heading: string;
  body: string;
  bullets?: string[];
  image?: string;
  imageAlt?: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;          // 1–2 sentences for card
  tags: Tag[];
  year: string;
  role: string;
  team: string;
  timeframe: string;
  tools: string[];
  coverImage: string;
  coverAlt: string;
  featured: boolean;        // show on homepage
  problem: string;
  constraints: string[];
  approach: CaseStudySection[];
  keyDecisions: string[];
  screens: { src: string; alt: string; caption?: string }[];
  metrics: Metric[];
  whatNext: string;
}

export const caseStudies: CaseStudy[] = [
  // ── Case Study 1 ──────────────────────────────────────────
  {
    slug: "onboarding-redesign",
    title: "Cutting Onboarding Drop-Off by 40%",
    subtitle: "Reimagining the first 5 minutes of a B2B SaaS product",
    summary:
      "Redesigned a 12-step onboarding flow into a 3-step progressive reveal, increasing activation by 40% in 6 weeks.",
    tags: ["Discovery", "0→1", "Research"],
    year: "2024",
    role: "Lead Product Designer",
    team: "1 PM, 2 Engineers, 1 Researcher",
    timeframe: "6 weeks",
    tools: ["Figma", "Maze", "FullStory", "Notion"],
    coverImage:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&q=80",
    coverAlt: "Team collaborating on a whiteboard with sticky notes",
    featured: true,
    problem:
      "70% of new users abandoned setup before reaching the core value moment. Sessions recordings showed confusion at step 4 (workspace configuration) every single time — users didn't understand why they were being asked for it.",
    constraints: [
      "No backend changes in sprint 1 — front-end only redesign",
      "Must support existing enterprise SSO flows",
      "Localized for 8 languages from day 1",
      "Accessibility: WCAG 2.1 AA required",
    ],
    approach: [
      {
        heading: "Discovery & Research",
        body: "Ran 12 moderated usability sessions and analyzed 500 FullStory sessions. Mapped a full Jobs-to-be-Done framework to understand what 'done' looked like for different user personas.",
        image:
          "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=900&q=80",
        imageAlt: "Sticky notes on a whiteboard showing user journey mapping",
      },
      {
        heading: "Problem Framing",
        body: "Reframed the brief from 'fix onboarding' to 'get users to their first value moment in <3 minutes.' This shifted our success metric from 'form completion' to 'first meaningful action.'",
        bullets: [
          "Old metric: step completion rate",
          "New metric: time-to-first-value (T2FV)",
          "Defined 'first value moment' as: inviting one teammate",
        ],
      },
      {
        heading: "Ideation & Testing",
        body: "Ran 3 rounds of rapid prototype testing using Maze. Each round had a focused hypothesis. Discarded 2 full directions before finding the progressive-reveal pattern.",
      },
    ],
    keyDecisions: [
      "Deferred workspace configuration to post-activation (not step 4) — reduced required fields from 12 to 3",
      "Added a 'preview' mode so users could explore before committing — killed anxiety",
      "Replaced progress bar with outcome language ('You're 1 step from inviting your team') — increased motivation",
      "Skippable steps with a persistent 'finish setup' nudge — respected user autonomy",
    ],
    screens: [
      {
        src: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=900&q=80",
        alt: "Before: the old 12-step onboarding flow",
        caption: "Before: 12 steps, high cognitive load",
      },
      {
        src: "https://images.unsplash.com/photo-1555421689-d68471e189f2?w=900&q=80",
        alt: "After: the new 3-step onboarding flow",
        caption: "After: 3 steps, outcome-focused language",
      },
    ],
    metrics: [
      { value: "40%", label: "increase in activation rate" },
      { value: "3×",  label: "faster time-to-first-value" },
      { value: "23%", label: "increase in trial-to-paid conversion" },
    ],
    whatNext:
      "Personalized onboarding paths by role (admin vs. end-user). A/B test a video-first variant. Explore in-app coach marks for the first week of usage.",
  },

  // ── Case Study 2 ──────────────────────────────────────────
  {
    slug: "ai-search-interface",
    title: "Designing Trust Into an AI Search Interface",
    subtitle: "Making AI answers feel reliable without hiding their limits",
    summary:
      "Led the 0→1 design of an AI-powered knowledge search tool, shipping to 8,000 beta users in 10 weeks.",
    tags: ["AI", "0→1", "Web"],
    year: "2024",
    role: "Senior Product Designer",
    team: "1 PM, 4 Engineers, 1 Data Scientist",
    timeframe: "10 weeks",
    tools: ["Figma", "Framer", "UserTesting", "Linear"],
    coverImage:
      "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1200&q=80",
    coverAlt: "Abstract visualization of AI neural network patterns",
    featured: true,
    problem:
      "Internal research showed users over-trusted AI answers — they stopped fact-checking, which led to errors propagating into decisions. Simultaneously, power users wanted more transparency into how the AI reached conclusions. Two conflicting needs, one interface.",
    constraints: [
      "AI model accuracy ~88% — we had to design for the 12% failure case",
      "No dedicated ML explainability tooling in existing stack",
      "Launch tied to company-wide all-hands in 10 weeks",
      "Must work on mobile (35% of traffic)",
    ],
    approach: [
      {
        heading: "Trust Framework Research",
        body: "Reviewed academic literature on human-AI interaction and ran a 2-week diary study with 20 internal beta users. Identified 3 trust failure modes: over-trust, under-trust, and calibration breakdown.",
        bullets: [
          "Over-trust: users accepted wrong answers without question",
          "Under-trust: users ignored correct answers due to past errors",
          "Calibration: users couldn't tell when to trust and when to verify",
        ],
      },
      {
        heading: "Design Principles",
        body: "Established 4 principles to guide every decision: Show confidence not certainty. Always offer an escape hatch. Never hide the source. Reward verification.",
      },
      {
        heading: "Prototyping Trust Signals",
        body: "Tested 5 different 'confidence signal' UI patterns — from color coding to explicit percentages to hedging language. Hedging language ('This is based on 3 sources') outperformed all visual-only approaches.",
      },
    ],
    keyDecisions: [
      "Replaced confidence percentage (felt arbitrary) with source count + recency badges",
      "Added a 'Why this answer?' expandable panel — used by 31% of sessions",
      "Designed a 'Report an issue' micro-flow that fed directly into model retraining",
      "Progressive disclosure: simple answer first, depth for power users one tap away",
    ],
    screens: [
      {
        src: "https://images.unsplash.com/photo-1676277791608-ac54525aa94d?w=900&q=80",
        alt: "AI search results page with confidence indicators",
        caption: "Search results with source transparency panel",
      },
      {
        src: "https://images.unsplash.com/photo-1673187789786-d6ccfa18aa00?w=900&q=80",
        alt: "Mobile view of AI answer with source breakdown",
        caption: "Mobile: progressive disclosure of AI reasoning",
      },
    ],
    metrics: [
      { value: "8,000", label: "beta users in week 1" },
      { value: "31%",   label: "used 'Why this answer?' panel" },
      { value: "4.6/5", label: "trust score in post-launch survey" },
    ],
    whatNext:
      "Personalized confidence thresholds per user role. Explore multi-turn conversation UI. Build an 'uncertainty dashboard' for team leads.",
  },

  // ── Case Study 3 ──────────────────────────────────────────
  {
    slug: "design-system",
    title: "Building a Design System From Scratch",
    subtitle: "Unifying 4 product lines with a single component library",
    summary:
      "Created a company-wide design system adopted by 6 product teams, reducing design-to-dev handoff time by half.",
    tags: ["Systems", "Research"],
    year: "2023",
    role: "Design Systems Lead",
    team: "2 Designers, 3 Engineers, 1 Content Strategist",
    timeframe: "6 months",
    tools: ["Figma", "Storybook", "Chromatic", "Notion", "GitHub"],
    coverImage:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200&q=80",
    coverAlt: "Design system component library overview in Figma",
    featured: true,
    problem:
      "4 product lines had diverged over 3 years. The same 'button' existed in 11 different visual variants. Engineers were rebuilding shared components every quarter. Designers spent 30% of sprint time maintaining inconsistent libraries instead of solving user problems.",
    constraints: [
      "No rewrite — must be additive to existing codebases",
      "Must support React, Vue, and a legacy Angular app",
      "Small team: 2 designers + 3 engineers total",
      "Governance model needed from day 1 (not bolted on later)",
    ],
    approach: [
      {
        heading: "Audit & Inventory",
        body: "Ran a full component audit across 4 products — 3,200 screens, 180 unique components identified, consolidated to 62 core components. Used Figma's component analytics to prioritize by usage frequency.",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=80",
        imageAlt: "Component audit spreadsheet showing duplicate components",
      },
      {
        heading: "Token Architecture",
        body: "Designed a 3-tier token model: global → semantic → component. This allowed theming without touching component code.",
        bullets: [
          "Global: raw values (color-blue-500, space-4)",
          "Semantic: role-based (color-interactive-primary, space-component-gap)",
          "Component: local overrides (button-padding-x)",
        ],
      },
      {
        heading: "Contribution Model",
        body: "Established a RFC (Request for Component) process. Any team could propose a component; the DS team reviewed for generalizability. This turned adoption from a top-down mandate into a bottom-up movement.",
      },
    ],
    keyDecisions: [
      "Shipped an 'escape hatch' pattern — teams could override locally without breaking the system",
      "Versioned Figma libraries to match npm package versions — eliminated sync confusion",
      "Built a component status dashboard (beta/stable/deprecated) — reduced support tickets 60%",
      "Created a 'design system office hours' — built trust and surfaced real-world edge cases",
    ],
    screens: [
      {
        src: "https://images.unsplash.com/photo-1561736778-92e52a7769ef?w=900&q=80",
        alt: "Design system documentation site",
        caption: "Component documentation with usage guidelines",
      },
      {
        src: "https://images.unsplash.com/photo-1542744094-24638eff58bb?w=900&q=80",
        alt: "Figma component library overview",
        caption: "Figma library: 62 components, 3-tier token system",
      },
    ],
    metrics: [
      { value: "50%",  label: "reduction in handoff time" },
      { value: "6",    label: "product teams adopted in 3 months" },
      { value: "62",   label: "components from 180 duplicates" },
    ],
    whatNext:
      "Expand to mobile native (iOS + Android). Automate token sync via Style Dictionary. Build a usage analytics pipeline to prioritize future components.",
  },
];

// Helper: get featured case studies for the homepage
export const featuredCaseStudies = caseStudies.filter((cs) => cs.featured);

// Helper: get all unique tags
export const allTags: Tag[] = Array.from(
  new Set(caseStudies.flatMap((cs) => cs.tags))
) as Tag[];
