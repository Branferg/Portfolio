"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Tag } from "./Tag";
import type { CaseStudy } from "@/content/case-studies";

interface CaseStudyCardProps {
  study: CaseStudy;
  index?: number;
}

export function CaseStudyCard({ study, index = 0 }: CaseStudyCardProps) {
  const reduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  // Tilt effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [4, -4]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-4, 4]), { stiffness: 300, damping: 30 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduced) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={reduced ? {} : { rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: reduced ? 0 : index * 0.1, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      className="group relative"
    >
      <Link
        href={`/work/${study.slug}`}
        className="block bg-[var(--surface)] rounded-2xl overflow-hidden border border-[var(--border)]
                   hover:border-[rgba(var(--accent-rgb),0.4)]
                   hover:shadow-[0_8px_40px_rgba(var(--accent-rgb),0.12)]
                   transition-all duration-300 card-shine focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
        tabIndex={0}
        aria-label={`Read case study: ${study.title}`}
      >
        {/* Cover image */}
        <div className="relative h-52 overflow-hidden">
          <Image
            src={study.coverImage}
            alt={study.coverAlt}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Year badge */}
          <span className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full">
            {study.year}
          </span>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {study.tags.map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </div>

          <h3 className="text-lg font-[var(--font-display)] font-bold text-[var(--text-primary)] mb-2 leading-snug group-hover:text-[var(--accent)] transition-colors duration-200">
            {study.title}
          </h3>

          <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
            {study.summary}
          </p>

          {/* Meta row */}
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>{study.role}</span>
            <span className="flex items-center gap-1 text-[var(--accent)] font-medium">
              Read case study
              <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
