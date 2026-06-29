import Image from "next/image";
import { cn } from "@/lib/utils";
import type { MediaRatio } from "@/types";

interface MediaFrameProps {
  /**
   * Image path (e.g. "/images/projects/pixelforge/desktop.png").
   * When omitted, a styled placeholder is shown instead — no layout shift
   * either way because the frame reserves a fixed aspect ratio.
   *
   * TODO: pass real screenshots here once added to /public/images.
   */
  src?: string | null;
  /** Required alt text — describes the screenshot for screen readers. */
  alt: string;
  /** Small label shown inside the placeholder state. */
  label?: string;
  /** Aspect ratio. Defaults to 16:9 per the blueprint's card spec. */
  ratio?: MediaRatio;
  /**
   * How the image fills the frame. "cover" crops to fill (good for art);
   * "contain" shows the whole image with no cropping (good for UI screenshots,
   * which must not have their edges cut off).
   */
  fit?: "cover" | "contain";
  /** next/image quality (1–100). Higher keeps UI text crisp. */
  quality?: number;
  /** Pass true for above-the-fold images (sets next/image priority). */
  priority?: boolean;
  /** Responsive sizes hint for next/image. */
  sizes?: string;
  className?: string;
}

const ratioClass: Record<NonNullable<MediaFrameProps["ratio"]>, string> = {
  "16/9": "aspect-video",
  "4/3": "aspect-[4/3]",
  "1/1": "aspect-square",
  // Matches full desktop screenshots (~1920×915) so nothing is cropped.
  wide: "aspect-[1920/915]",
  // Matches phone screens (~393×852) so mobile mockups display fully.
  portrait: "aspect-[393/852]",
};

export function MediaFrame({
  src,
  alt,
  label,
  ratio = "16/9",
  fit = "cover",
  quality = 90,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  className,
}: MediaFrameProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-none border border-border",
        fit === "contain" ? "bg-surface-2" : "bg-surface",
        ratioClass[ratio],
        className
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          quality={quality}
          className={fit === "contain" ? "object-contain" : "object-cover"}
        />
      ) : (
        // Placeholder state — flat surface + label. No gradient, no glow.
        // role="img" so the alt text still reaches assistive tech.
        <div
          role="img"
          aria-label={`${alt} (screenshot coming soon)`}
          className="grid-lines absolute inset-0 flex flex-col items-center justify-center gap-3 bg-surface-2 p-4 text-center"
        >
          <svg
            aria-hidden="true"
            className="h-7 w-7 text-muted/50"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m21 15-5-5L5 21" />
          </svg>
          <span className="label text-muted/80">
            {label ?? "Screenshot coming soon"}
          </span>
        </div>
      )}
    </div>
  );
}
