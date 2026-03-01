"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { CaseStudyCard } from "@/components/ui/CaseStudyCard";
import { Tag } from "@/components/ui/Tag";
import { caseStudies, allTags } from "@/content/case-studies";
import type { Tag as TagType } from "@/content/case-studies";

export default function WorkPage() {
  const [activeTag, setActiveTag] = useState<TagType | null>(null);

  const filtered = activeTag
    ? caseStudies.filter((cs) => cs.tags.includes(activeTag))
    : caseStudies;

  return (
    <PageWrapper>
      <section className="section-pad">
        <div className="container">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-xl mb-12"
          >
            <p className="text-sm font-medium text-[var(--accent)] uppercase tracking-widest mb-3">
              Portfolio
            </p>
            <h1 className="text-4xl sm:text-5xl font-[var(--font-display)] font-bold text-[var(--text-primary)] mb-4">
              Selected work
            </h1>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
              End-to-end case studies covering discovery, design, and measurable
              outcomes.
            </p>
          </motion.div>

          {/* Tag filters */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="flex flex-wrap gap-2 mb-10"
            role="group"
            aria-label="Filter by tag"
          >
            <Tag
              label="All"
              active={activeTag === null}
              onClick={() => setActiveTag(null)}
            />
            {allTags.map((tag) => (
              <Tag
                key={tag}
                label={tag}
                active={activeTag === tag}
                onClick={() => setActiveTag(activeTag === tag ? null : tag)}
              />
            ))}
          </motion.div>

          {/* Cards grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((study, i) => (
              <CaseStudyCard key={study.slug} study={study} index={i} />
            ))}
          </motion.div>

          {filtered.length === 0 && (
            <p className="text-center text-[var(--text-muted)] py-16">
              No case studies match that filter.
            </p>
          )}
        </div>
      </section>
    </PageWrapper>
  );
}
