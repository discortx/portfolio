import { Button } from "@/components/ui/Button";

export function CTABanner() {
  return (
    <section className="bg-accent text-ink">
      <div className="container section-py">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink/70">
          Available for freelance work
        </p>
        <div className="mt-6 flex flex-col items-start gap-10 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-[16ch] text-balance text-5xl leading-[0.9] text-ink sm:text-7xl">
            Let&rsquo;s build something together.
          </h2>
          <div className="shrink-0">
            <p className="measure mb-6 text-ink/80">
              Tell me about your project — I&rsquo;ll get back to you within 24
              hours.
            </p>
            <Button
              href="/contact"
              size="lg"
              variant="secondary"
              className="border-ink text-ink hover:bg-ink hover:text-accent hover:border-ink"
            >
              Start a conversation →
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
