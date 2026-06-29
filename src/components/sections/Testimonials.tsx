import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Placeholder state — Zeeshan has no testimonials collected yet (content.md §8).
 * When the first reviews come in, render <TestimonialCard /> from
 * "@/components/ui/TestimonialCard" in a responsive grid here.
 */
export function Testimonials() {
  return (
    <section className="border-t border-border">
      <div className="container section-py">
        <SectionHeading eyebrow="Kind words / 003" title="Testimonials" />
        <div className="mt-12 border border-border bg-surface p-10 sm:p-14">
          <p className="font-display text-3xl uppercase leading-tight text-text sm:text-4xl">
            Testimonials
            <br />
            <span className="text-border-hover">coming soon.</span>
          </p>
          <p className="measure mt-6 text-muted">
            I&rsquo;m collecting feedback from recent collaborators. Want to be
            one of the first?{" "}
            <a href="/contact" className="prose-link">
              Let&rsquo;s work together
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
