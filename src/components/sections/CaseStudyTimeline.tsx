"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { CaseStudySection } from "@/content/case-studies";
import Image from "next/image";

interface CaseStudyTimelineProps {
  sections: CaseStudySection[];
}

export function CaseStudyTimeline({ sections }: CaseStudyTimelineProps) {
  const reduced = useReducedMotion();

  return (
    <div className="relative">
      {/* Vertical line */}
      <div
        className="absolute left-4 top-0 bottom-0 w-px bg-[var(--border)] md:left-8"
        aria-hidden="true"
      />

      <div className="space-y-12">
        {sections.map((section, i) => (
          <TimelineItem
            key={i}
            section={section}
            index={i}
            reduced={reduced}
          />
        ))}
      </div>
    </div>
  );
}

function TimelineItem({
  section,
  index,
  reduced,
}: {
  section: CaseStudySection;
  index: number;
  reduced: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={reduced ? false : { opacity: 0, x: -16 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: 0.1, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      className="relative pl-12 md:pl-20"
    >
      {/* Dot */}
      <motion.div
        initial={reduced ? false : { scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ delay: 0.05, duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
        className="absolute left-0 md:left-4 top-1 w-8 h-8 rounded-full bg-[var(--accent-soft)] border-2 border-[var(--accent)] flex items-center justify-center text-xs font-bold text-[var(--accent)]"
        aria-hidden="true"
      >
        {index + 1}
      </motion.div>

      {/* Content */}
      <h3 className="text-xl font-[var(--font-display)] font-bold text-[var(--text-primary)] mb-3">
        {section.heading}
      </h3>
      <p className="text-[var(--text-secondary)] leading-relaxed mb-4">
        {section.body}
      </p>

      {section.bullets && (
        <ul className="space-y-2 mb-4" role="list">
          {section.bullets.map((b, bi) => (
            <li key={bi} className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
              {b}
            </li>
          ))}
        </ul>
      )}

      {section.image && (
        <div className="relative mt-6 rounded-xl overflow-hidden border border-[var(--border)] aspect-video">
          <Image
            src={section.image}
            alt={section.imageAlt ?? ""}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 800px"
          />
        </div>
      )}
    </motion.div>
  );
}
