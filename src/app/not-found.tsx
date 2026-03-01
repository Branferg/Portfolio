import { PageWrapper } from "@/components/layout/PageWrapper";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <PageWrapper>
      <div className="container flex flex-col items-center justify-center min-h-[60vh] text-center gap-6">
        <p className="text-8xl font-[var(--font-display)] font-bold text-[var(--accent)] opacity-20">
          404
        </p>
        <h1 className="text-3xl font-[var(--font-display)] font-bold text-[var(--text-primary)]">
          Page not found
        </h1>
        <p className="text-[var(--text-secondary)] max-w-sm">
          That page doesn't exist. Maybe it was moved, or maybe it never existed
          in the first place.
        </p>
        <div className="flex gap-3">
          <Button href="/" variant="primary">Go home</Button>
          <Button href="/work" variant="secondary">View work</Button>
        </div>
      </div>
    </PageWrapper>
  );
}
