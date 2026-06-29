import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  className?: string;
  /** Amber highlight variant — use sparingly (blueprint: 2–3 per page). */
  highlight?: boolean;
}

/** Tag / pill — accent-tinted by default per the blueprint's badge spec. */
export function Badge({ children, className, highlight = false }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-none border px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider",
        // Default tags are outlined; `highlight` is the solid lime accent.
        highlight
          ? "border-accent bg-accent text-ink"
          : "border-border bg-transparent text-muted",
        className
      )}
    >
      {children}
    </span>
  );
}
