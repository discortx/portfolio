import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Small eyebrow label above the title (uppercase, muted). */
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && <p className="label mb-4">{eyebrow}</p>}
      <h2 className="text-balance text-3xl text-text sm:text-4xl">{title}</h2>
      {subtitle && (
        <p className="measure mt-4 text-lg text-muted">{subtitle}</p>
      )}
    </div>
  );
}
