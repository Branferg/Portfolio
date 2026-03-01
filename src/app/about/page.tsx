import type { Metadata } from "next";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${site.name}, ${site.role} — ${site.tagline}`,
};

export default function AboutPage() {
  return (
    <PageWrapper>
      <section className="section-pad">
        <div className="container max-w-4xl">
          {/* Header */}
          <ScrollReveal className="mb-16">
            <p className="text-sm font-medium text-[var(--accent)] uppercase tracking-widest mb-4">
              About
            </p>
            <h1 className="text-4xl sm:text-5xl font-[var(--font-display)] font-bold text-[var(--text-primary)] mb-6">
              Hi, I'm {site.name.split(" ")[0]}.
            </h1>
            <div className="flex flex-wrap gap-3">
              <Button href={site.links.resume} variant="primary" external>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download Resume
              </Button>
              <Button href="/contact" variant="secondary">
                Get in touch
              </Button>
            </div>
          </ScrollReveal>

          {/* Narrative paragraphs */}
          <ScrollReveal className="mb-16">
            <div className="prose prose-lg max-w-none space-y-6">
              {site.aboutLong.map((para, i) => (
                <p key={i} className="text-lg text-[var(--text-secondary)] leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </ScrollReveal>

          {/* Principles */}
          <ScrollReveal className="mb-16">
            <h2 className="text-2xl font-[var(--font-display)] font-bold text-[var(--text-primary)] mb-8">
              How I work
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {site.principles.map((p, i) => (
                <div
                  key={i}
                  className="p-6 bg-[var(--bg-secondary)] rounded-2xl border border-[var(--border)]"
                >
                  <span className="text-2xl font-[var(--font-display)] font-bold text-[var(--accent)] mb-3 block">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-[var(--font-display)] font-bold text-[var(--text-primary)] mb-2">
                    {p.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {p.body}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Skills */}
          <ScrollReveal>
            <h2 className="text-2xl font-[var(--font-display)] font-bold text-[var(--text-primary)] mb-6">
              Skills & tools
            </h2>
            <div className="flex flex-wrap gap-2">
              {site.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-[var(--surface)] border border-[var(--border)] rounded-full text-sm text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageWrapper>
  );
}
