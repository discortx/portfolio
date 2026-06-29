import type { NavItem, SkillGroup, Stat } from "@/types";

/**
 * Single source of truth for personal info, links, and shared copy.
 * Real values are pulled from content.md. Items still missing are
 * marked with TODO so you can find-and-replace them quickly.
 */
export const site = {
  name: "Zeeshan Ahmad",
  displayName: "Zeeshan",
  // Wordmark used in the nav/footer logo.
  logoMark: "Zeeshan",
  role: "Frontend Developer & UI/UX Designer",
  location: "Pakistan",
  availability: "Available for freelance work",
  timezone: "PKT (UTC+5) — Pakistan Standard Time",
  workingHours: "All times available",
  responseTime: "Typically responds within 24 hours",

  email: "zeeshaanahmed8@gmail.com",

  // Public site URL — overridden by NEXT_PUBLIC_SITE_URL when set.
  // TODO: Set NEXT_PUBLIC_SITE_URL to your real domain before deploy.
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "http://localhost:3000",

  description:
    "Frontend developer & UI/UX designer based in Pakistan. Two years of clean code, minimal design, and products built from scratch — fast, accessible interfaces for businesses and founders worldwide.",

  tagline: "Clean code. Purposeful design. Built from Pakistan, for the world.",

  socials: {
    github: "https://github.com/discortx",
    // TODO: Add your LinkedIn URL when ready.
    linkedin: "",
    // TODO: Add your Upwork profile URL.
    upwork: "",
    // Daijoubu / design work lives here (optional).
    figma:
      "https://www.figma.com/design/G2xjIuR0jgDMdNN7OpeykW/Silksong?node-id=0-1",
  },
} as const;

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

/**
 * Social proof bar — only honest, verifiable signals. No invented ratings.
 * The "Hackathon Award" stat is the lime-highlighted standout (Daijoubu,
 * ITU University runner-up). Update these as the track record grows.
 */
export const stats: Stat[] = [
  { value: "4", label: "Projects Built", countTo: 4 },
  { value: "2", label: "Years Building for the Web", countTo: 2 },
  // The real, verifiable highlight — Daijoubu, ITU University hackathon.
  { value: "1", label: "Hackathon Award", countTo: 1 },
  { value: "24h", label: "Avg. Response Time", countTo: null },
];

/** Skills & tech stack (content.md §5). */
export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend Development",
    skills: [
      { name: "HTML5", level: "Expert" },
      { name: "CSS3", level: "Expert" },
      { name: "JavaScript", level: "Proficient" },
      { name: "React", level: "Proficient" },
      { name: "Responsive Design", level: "Expert" },
      { name: "Tailwind CSS", level: "Proficient" },
    ],
  },
  {
    category: "UI/UX Design",
    skills: [
      { name: "Figma", level: "Proficient" },
      { name: "Wireframing", level: "Proficient" },
      { name: "Prototyping", level: "Proficient" },
      { name: "Design Systems", level: "Learning" },
    ],
  },
  {
    category: "Tools & Platforms",
    skills: [
      { name: "Git & GitHub", level: "Proficient" },
      { name: "Vercel", level: "Proficient" },
      { name: "Supabase", level: "Familiar" },
      { name: "PostgreSQL", level: "Familiar" },
      { name: "Railway", level: "Familiar" },
      { name: "VS Code", level: "" },
    ],
  },
];

/** Flat marquee list for the Tech Stack section. */
export const techMarquee: string[] = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React",
  "Tailwind CSS",
  "Figma",
  "Git & GitHub",
  "Vercel",
  "Supabase",
  "PostgreSQL",
  "Railway",
  "VS Code",
];

/** Project-type options for the contact form dropdown (content.md §9). */
export const projectTypes = [
  "Web Development",
  "UI/UX Design",
  "Landing Page",
  "React App",
  "Other",
] as const;

/** Optional budget ranges for the contact form. */
export const budgetRanges = [
  "Under $500",
  "$500 – $1,000",
  "$1,000 – $3,000",
  "$3,000+",
  "Not sure yet",
] as const;
