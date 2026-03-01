import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";

export function AboutBlock() {
  return (
    <section className="section-pad bg-[var(--bg)]">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: text */}
          <ScrollReveal>
            <p className="text-sm font-medium text-[var(--accent)] uppercase tracking-widest mb-4">
              About me
            </p>
            <h2 className="text-3xl sm:text-4xl font-[var(--font-display)] font-bold text-[var(--text-primary)] mb-6">
              Designer who thinks in systems, ships in sprints
            </h2>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-8">
              {site.aboutShort}
            </p>
            <Button href="/about" variant="secondary">
              More about me
            </Button>
          </ScrollReveal>

          {/* Right: skills */}
          <ScrollReveal delay={0.15}>
            <div className="bg-[var(--bg-secondary)] rounded-2xl p-8 border border-[var(--border)]">
              <p className="text-sm font-medium text-[var(--text-muted)] mb-4 uppercase tracking-wide">
                Core skills
              </p>
              <div className="flex flex-wrap gap-2">
                {site.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-[var(--surface)] border border-[var(--border)] rounded-full text-sm text-[var(--text-secondary)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-[var(--border)]">
                <p className="text-sm text-[var(--text-muted)] mb-1">Based in</p>
                <p className="font-medium text-[var(--text-primary)]">{site.location}</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
