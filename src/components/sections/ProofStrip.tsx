"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { site } from "@/content/site";

function AnimatedNumber({ value }: { value: string }) {
  // We animate the container in, not the number itself (keeps it accessible)
  return <span>{value}</span>;
}

export function ProofStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="section-pad bg-[var(--bg-secondary)] border-y border-[var(--border)]"
      aria-label="Key outcomes and metrics"
    >
      <div className="container">
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center text-sm font-medium text-[var(--text-muted)] uppercase tracking-widest mb-10"
        >
          Outcomes that matter
        </motion.p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
          {site.metrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: reduced ? 0 : i * 0.1, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              className="flex flex-col items-center text-center gap-2"
            >
              <span className="text-3xl sm:text-4xl font-[var(--font-display)] font-bold text-[var(--accent)]">
                <AnimatedNumber value={metric.value} />
              </span>
              <span className="text-xs sm:text-sm text-[var(--text-secondary)] leading-snug max-w-[120px]">
                {metric.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
