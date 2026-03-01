import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Tag } from "@/components/ui/Tag";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { CaseStudyTimeline } from "@/components/sections/CaseStudyTimeline";
import { caseStudies } from "@/content/case-studies";
import { site } from "@/content/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) return {};
  return {
    title: cs.title,
    description: cs.summary,
    openGraph: {
      title: cs.title,
      description: cs.summary,
      images: [{ url: cs.coverImage, alt: cs.coverAlt }],
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) notFound();

  const currentIndex = caseStudies.indexOf(cs);
  const prev = caseStudies[currentIndex - 1] ?? null;
  const next = caseStudies[currentIndex + 1] ?? null;

  return (
    <PageWrapper>
      {/* ── Hero / Header ───────────────────────────────────── */}
      <section className="relative">
        {/* Cover image */}
        <div className="relative h-[45vh] min-h-[320px] w-full overflow-hidden">
          <Image
            src={cs.coverImage}
            alt={cs.coverAlt}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/40 to-transparent" />
        </div>

        {/* Metadata card */}
        <div className="container">
          <div className="-mt-16 relative z-10 bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-8 shadow-xl max-w-4xl">
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {cs.tags.map((tag) => (
                <Tag key={tag} label={tag} />
              ))}
            </div>

            <h1 className="text-3xl sm:text-4xl font-[var(--font-display)] font-bold text-[var(--text-primary)] mb-2">
              {cs.title}
            </h1>
            <p className="text-lg text-[var(--text-secondary)] mb-6">{cs.subtitle}</p>

            {/* Meta grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-[var(--border)]">
              {[
                { label: "Role", value: cs.role },
                { label: "Team", value: cs.team },
                { label: "Timeframe", value: cs.timeframe },
                { label: "Year", value: cs.year },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-xs text-[var(--text-muted)] uppercase tracking-wide mb-1">{label}</p>
                  <p className="text-sm font-medium text-[var(--text-primary)]">{value}</p>
                </div>
              ))}
            </div>

            {/* Tools */}
            <div className="mt-4 pt-4 border-t border-[var(--border)]">
              <p className="text-xs text-[var(--text-muted)] uppercase tracking-wide mb-2">Tools</p>
              <div className="flex flex-wrap gap-2">
                {cs.tools.map((tool) => (
                  <span key={tool} className="text-xs px-2.5 py-1 bg-[var(--bg-secondary)] text-[var(--text-secondary)] rounded-full border border-[var(--border)]">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Body ────────────────────────────────────────────── */}
      <div className="container max-w-4xl section-pad space-y-16">

        {/* Problem */}
        <ScrollReveal>
          <SectionLabel>The Problem</SectionLabel>
          <p className="text-lg text-[var(--text-secondary)] leading-relaxed">{cs.problem}</p>
        </ScrollReveal>

        {/* Constraints */}
        <ScrollReveal>
          <SectionLabel>Constraints</SectionLabel>
          <ul className="space-y-3" role="list">
            {cs.constraints.map((c, i) => (
              <li key={i} className="flex items-start gap-3 text-[var(--text-secondary)]">
                <span className="mt-2 w-2 h-2 rounded-full bg-[var(--accent)] shrink-0" />
                {c}
              </li>
            ))}
          </ul>
        </ScrollReveal>

        {/* Approach — animated timeline */}
        <ScrollReveal>
          <SectionLabel>Approach</SectionLabel>
          <CaseStudyTimeline sections={cs.approach} />
        </ScrollReveal>

        {/* Key decisions */}
        <ScrollReveal>
          <SectionLabel>Key Decisions</SectionLabel>
          <ul className="space-y-4" role="list">
            {cs.keyDecisions.map((d, i) => (
              <li
                key={i}
                className="flex items-start gap-4 p-4 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border)]"
              >
                <span className="shrink-0 w-7 h-7 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{d}</p>
              </li>
            ))}
          </ul>
        </ScrollReveal>

        {/* Screens */}
        {cs.screens.length > 0 && (
          <ScrollReveal>
            <SectionLabel>Screens</SectionLabel>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {cs.screens.map((screen, i) => (
                <figure key={i} className="space-y-2">
                  <div className="relative aspect-video rounded-xl overflow-hidden border border-[var(--border)]">
                    <Image
                      src={screen.src}
                      alt={screen.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  {screen.caption && (
                    <figcaption className="text-xs text-[var(--text-muted)] text-center">
                      {screen.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </ScrollReveal>
        )}

        {/* Outcomes */}
        <ScrollReveal>
          <SectionLabel>Outcomes & Metrics</SectionLabel>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {cs.metrics.map((m) => (
              <div
                key={m.label}
                className="flex flex-col items-center text-center gap-2 p-6 bg-[var(--bg-secondary)] rounded-2xl border border-[var(--border)]"
              >
                <span className="text-4xl font-[var(--font-display)] font-bold text-[var(--accent)]">
                  {m.value}
                </span>
                <span className="text-sm text-[var(--text-secondary)]">{m.label}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* What I'd do next */}
        <ScrollReveal>
          <SectionLabel>What I'd Do Next</SectionLabel>
          <p className="text-lg text-[var(--text-secondary)] leading-relaxed">{cs.whatNext}</p>
        </ScrollReveal>
      </div>

      {/* ── Next / Prev navigation ───────────────────────────── */}
      <div className="border-t border-[var(--border)]">
        <div className="container py-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {prev ? (
            <Link
              href={`/work/${prev.slug}`}
              className="group flex flex-col gap-1 p-6 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border)] hover:border-[rgba(var(--accent-rgb),0.4)] transition-all"
            >
              <span className="text-xs text-[var(--text-muted)] uppercase tracking-wide">Previous</span>
              <span className="font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">{prev.title}</span>
            </Link>
          ) : <div />}

          {next ? (
            <Link
              href={`/work/${next.slug}`}
              className="group flex flex-col gap-1 p-6 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border)] hover:border-[rgba(var(--accent-rgb),0.4)] transition-all text-right sm:items-end"
            >
              <span className="text-xs text-[var(--text-muted)] uppercase tracking-wide">Next</span>
              <span className="font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">{next.title}</span>
            </Link>
          ) : <div />}
        </div>
      </div>
    </PageWrapper>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sm font-medium text-[var(--accent)] uppercase tracking-widest mb-4">
      {children}
    </p>
  );
}
