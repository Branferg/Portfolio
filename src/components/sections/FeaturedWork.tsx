import { CaseStudyCard } from "@/components/ui/CaseStudyCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { featuredCaseStudies } from "@/content/case-studies";

export function FeaturedWork() {
  return (
    <section className="section-pad bg-[var(--bg)]">
      <div className="container">
        {/* Section header */}
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-sm font-medium text-[var(--accent)] mb-2 uppercase tracking-widest">
              Selected Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-[var(--font-display)] font-bold text-[var(--text-primary)]">
              Case studies
            </h2>
          </div>
          <Button href="/work" variant="ghost">
            View all work
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Button>
        </ScrollReveal>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCaseStudies.map((study, i) => (
            <CaseStudyCard key={study.slug} study={study} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
