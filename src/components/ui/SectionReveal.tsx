import type { ReactNode } from "react";

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  /** Kept for API compatibility — no longer drives an animation. */
  delay?: number;
  as?: "div" | "section" | "li" | "article";
}

/**
 * Static passthrough. The old scroll-triggered fade-up was removed in the
 * visual redesign — fading every section on scroll is the most overused
 * "AI portfolio" tell. Content now simply renders in place; the only
 * scroll animation on the site is the one-time card lift in <Reveal />.
 */
export function SectionReveal({
  children,
  className,
  as: Tag = "div",
}: SectionRevealProps) {
  return <Tag className={className}>{children}</Tag>;
}
