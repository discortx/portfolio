import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  /** Adds the hover lift + border shift (blueprint card spec). */
  interactive?: boolean;
}

export function Card({ children, className, interactive = false }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-none border border-border bg-surface p-6 transition-all duration-150 ease-out",
        // Hover: lift + hard lime offset shadow (neo-brutalist).
        interactive &&
          "hover:-translate-x-1 hover:-translate-y-1 hover:border-accent hover:shadow-hard",
        className
      )}
    >
      {children}
    </div>
  );
}
