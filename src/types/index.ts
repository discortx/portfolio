export type ProjectCategory =
  | "Frontend Development"
  | "Frontend Development + Backend"
  | "UI/UX Design"
  | "Software Engineering";

export interface CaseStudyBlock {
  /** Section heading shown on the case study page. */
  heading: string;
  /** One or more paragraphs of body copy. */
  body: string[];
  /** Optional bullet list (e.g. key decisions). */
  bullets?: string[];
}

/** Frame shape for an image. "wide" ≈ desktop screenshot, "portrait" ≈ phone. */
export type MediaRatio = "16/9" | "4/3" | "1/1" | "wide" | "portrait";

export interface ProjectImage {
  src: string;
  /** Descriptive alt text for screen readers. */
  alt: string;
  /** Frame shape. Defaults to "wide" (desktop). Use "portrait" for phone screens. */
  ratio?: MediaRatio;
}

export interface Project {
  slug: string;
  name: string;
  /** e.g. "Landing Page", "Full-Stack Social Media Web App" */
  type: string;
  category: ProjectCategory;
  /** e.g. "Live", "Design Only", "Completed" */
  status: string;
  year: string;
  role: string;
  /** e.g. "Personal Project", "Hackathon Project — ITU University" */
  builtAs: string;
  /** Optional achievement badge, e.g. "🏆 Runner-Up". */
  achievement?: string;
  tech: string[];
  /** Live URL — null when not publicly deployed. */
  liveUrl: string | null;
  /** External design/Figma link (case-study CTA). */
  figmaUrl?: string | null;
  /** One-line summary for cards. */
  summary: string;
  /** One-line problem statement for the index card. */
  problem: string;
  /** One-line result/outcome for the index card. */
  result: string;
  /** Whether to feature on the home page. */
  featured: boolean;
  /** Ordered case-study sections (Context → Problem → Solution → Results). */
  caseStudy: CaseStudyBlock[];
  /** Cover image (cards + case-study hero). Null until a screenshot is added. */
  cover?: ProjectImage | null;
  /** Ordered gallery screenshots for the case-study "Screens" section. */
  gallery?: ProjectImage[];
  /** Alt-text labels for the screenshots still to be added (placeholder fallback). */
  screenshotsNeeded: string[];
}

export interface Service {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  bestFor: string;
  /** Price signal or "Request a quote". */
  startingFrom: string;
}

export interface Stat {
  value: string;
  label: string;
  /** Numeric target for the count-up animation; null = non-numeric (e.g. "Available"). */
  countTo: number | null;
  /** Suffix appended after the counted number, e.g. "+", "%". */
  suffix?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SkillGroup {
  category: string;
  skills: { name: string; level: string }[];
}
