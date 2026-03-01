"use client";
import { motion, type Variants } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Hero() {
  const reduced = useReducedMotion();

  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: reduced ? 0 : 0.12, delayChildren: 0.1 } },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: reduced ? 0 : 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };

  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden">
      {/* Animated mesh gradient background */}
      <div className="mesh-gradient" aria-hidden="true" />

      {/* Dot grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle, var(--text-primary) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden="true"
      />

      <div className="container relative z-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Eyebrow */}
          <motion.div variants={item} className="mb-6">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)] bg-[var(--accent-soft)] px-4 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
              Available for new opportunities
            </span>
          </motion.div>

          {/* Name + role */}
          <motion.div variants={item}>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-[var(--font-display)] font-bold text-[var(--text-primary)] mb-4 leading-[1.05] tracking-tight">
              {site.name}
              <span className="text-[var(--accent)]">.</span>
              <br />
              <span className="text-[var(--text-secondary)]">{site.role}</span>
            </h1>
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={item}
            className="text-xl sm:text-2xl text-[var(--text-secondary)] mb-10 max-w-xl leading-relaxed"
          >
            {site.tagline}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="flex flex-wrap gap-3">
            <Button href="/work" variant="primary">
              View Work
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Button>
            <Button href="/contact" variant="secondary">
              Get in Touch
            </Button>
          </motion.div>

          {/* Scroll hint */}
          <motion.div
            variants={item}
            className="mt-16 flex items-center gap-3 text-xs text-[var(--text-muted)]"
          >
            <motion.div
              animate={reduced ? {} : { y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
              aria-hidden="true"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </motion.div>
            <span>Scroll to explore</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
