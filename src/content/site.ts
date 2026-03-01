/**
 * ╔══════════════════════════════════════════════════════════╗
 * ║            EDIT YOUR CONTENT HERE                       ║
 * ║  This file drives the entire site. Change anything!     ║
 * ╚══════════════════════════════════════════════════════════╝
 */

export const site = {
  // ── Personal info ─────────────────────────────────────────
  name: "Alex Morgan",
  role: "Product Designer",
  tagline: "I turn ambiguous problems into clear, lovable products.",
  email: "hello@alexmorgan.design",
  location: "San Francisco, CA",

  // ── Social / links ────────────────────────────────────────
  links: {
    linkedin: "https://linkedin.com/in/alexmorgan",
    dribbble: "https://dribbble.com/alexmorgan",
    twitter: "https://twitter.com/alexmorgan",
    github: "https://github.com/alexmorgan",
    resume: "/resume-alex-morgan.pdf", // place your PDF in /public/
  },

  // ── SEO / OpenGraph ───────────────────────────────────────
  seo: {
    title: "Alex Morgan — Product Designer",
    description:
      "Product Designer specializing in 0→1 products, AI interfaces, and design systems. Based in San Francisco.",
    url: "https://alexmorgan.design",
    ogImage: "/og-image.png", // place in /public/
  },

  // ── Proof strip (metrics on homepage) ────────────────────
  // Edit these numbers to match your real outcomes
  metrics: [
    { value: "40%", label: "increase in user activation" },
    { value: "3×",  label: "faster onboarding flow" },
    { value: "0→1", label: "products shipped end-to-end" },
    { value: "12+", label: "cross-functional teams led" },
    { value: "92",  label: "NPS score, last product" },
  ],

  // ── Short About block (homepage) ──────────────────────────
  aboutShort:
    "I'm a product designer with 6 years of experience building digital products at the intersection of clarity and craft. I partner with PMs, engineers, and researchers to move fast without breaking trust.",

  // ── Skills (About page) ───────────────────────────────────
  skills: [
    "Product Strategy",
    "User Research",
    "Interaction Design",
    "Prototyping",
    "Design Systems",
    "Figma",
    "Usability Testing",
    "0→1 Products",
    "AI/ML Interfaces",
    "Accessibility",
    "Lean UX",
    "Continuous Discovery",
  ],

  // ── Principles (About page) ───────────────────────────────
  principles: [
    {
      title: "Clarity over cleverness",
      body: "The best design is the one users never have to think about.",
    },
    {
      title: "Research first, pixels later",
      body: "I don't wireframe until I understand the problem deeply.",
    },
    {
      title: "Ship, learn, iterate",
      body: "Perfect is the enemy of shipped. I bias toward momentum.",
    },
  ],

  // ── About narrative (About page) ──────────────────────────
  aboutLong: [
    "I've spent the last 6 years designing products people actually want to use — from 0→1 consumer apps to enterprise tools used by thousands of teams.",
    "My background in cognitive psychology shapes how I think about interfaces: attention is scarce, working memory is limited, and the best UX removes friction before users notice it existed.",
    "When I'm not designing, I'm probably hiking, over-analyzing typefaces, or debating whether a 4px grid is better than an 8px grid. (It's 8px.)",
  ],
};

export type Site = typeof site;
