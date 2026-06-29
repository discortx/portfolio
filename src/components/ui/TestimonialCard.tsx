import { Card } from "./Card";

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  /** Initials shown in the avatar circle. */
  initials: string;
  projectType?: string;
}

interface TestimonialCardProps {
  testimonial: Testimonial;
}

/**
 * Real testimonial card. Not used yet — Zeeshan has none collected (content.md §8),
 * so the home page shows a placeholder state instead. Kept here so it's a one-liner
 * to swap in once the first reviews come in.
 *
 * TODO: collect 2–3 testimonials, then render these via the Testimonials section.
 */
export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <Card className="flex flex-col gap-4">
      <p className="text-pretty text-text">&ldquo;{testimonial.quote}&rdquo;</p>
      <div className="mt-auto flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold text-accent-2"
        >
          {testimonial.initials}
        </span>
        <div className="text-sm">
          <p className="font-medium text-text">{testimonial.name}</p>
          <p className="text-muted">{testimonial.role}</p>
        </div>
      </div>
    </Card>
  );
}
