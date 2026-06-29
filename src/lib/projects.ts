import type { Project } from "@/types";

/**
 * Projects from content.md §7, mapped onto the blueprint's case-study
 * structure (Context → Problem → Solution → Results).
 *
 * TODO (per project): add real screenshots to /public/images/projects/<slug>/
 *   — the `screenshotsNeeded` list names what each project still needs.
 */
export const projects: Project[] = [
  {
    slug: "pixelforge",
    name: "PixelForge",
    type: "Landing Page",
    category: "Frontend Development",
    status: "Live",
    year: "2024",
    role: "Solo — Design & Development",
    builtAs: "Personal Project",
    tech: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://landing-page-silk-sigma-25.vercel.app/",
    summary:
      "A full agency landing page for a fictional web design studio — built to demonstrate real-world frontend skills.",
    problem:
      "Build something that looks and feels production-grade — not a tutorial project.",
    result:
      "A portfolio-quality landing page, deployed and live on Vercel.",
    featured: true,
    caseStudy: [
      {
        heading: "Context",
        body: [
          "PixelForge is a complete landing page for a fictional web design studio, designed and built solo as a personal project.",
          "The goal was a website that looked and felt like a professional, production-grade product — the kind a real agency would ship — rather than another tutorial clone.",
        ],
      },
      {
        heading: "The Problem",
        body: [
          "Most practice projects stop at a hero and a couple of cards. The real challenge was designing and developing a complete, multi-section landing page solo — with clean code, real polish, and a layout that holds up on every screen.",
        ],
      },
      {
        heading: "The Solution",
        body: [
          "I built the full page by hand: a sticky navigation, hero section, services grid, a project showcase with mockup cards, testimonials, a contact form with validation, and a complete footer — mobile-responsive throughout.",
        ],
        bullets: [
          "Wrote all HTML, CSS, and JavaScript by hand — no frameworks, no templates",
          "Designed the layout and visual hierarchy before writing a single line of code",
          "Added form validation with custom error states",
          "Optimized for fast load and clean, semantic structure",
        ],
      },
      {
        heading: "Results",
        body: [
          "A portfolio-quality landing page that demonstrates the ability to design and build a complete, professional product from scratch — deployed and live on Vercel.",
        ],
      },
    ],
    cover: {
      src: "/images/projects/pixelforge/cover.png",
      alt: "PixelForge landing page hero — “Beautiful Websites. Real Results.” on a dark navy gradient with a “Now accepting new projects” badge",
      ratio: "wide",
    },
    gallery: [
      {
        src: "/images/projects/pixelforge/01.png",
        alt: "PixelForge services section — “Precision Craft, Built to Perform” with four service cards",
        ratio: "wide",
      },
      {
        src: "/images/projects/pixelforge/02.png",
        alt: "PixelForge recent-projects showcase — Finvault, Rosso Dining, Vera, and Flowly shown in browser mockups",
        ratio: "wide",
      },
      {
        src: "/images/projects/pixelforge/03.png",
        alt: "PixelForge contact section — “Let’s Build Something Remarkable Together” with a contact form on a blue gradient",
        ratio: "wide",
      },
    ],
    screenshotsNeeded: [
      "Full desktop view (1440px)",
      "Mobile view (390px)",
      "Hero section close-up",
      "Services section",
      "Contact form",
    ],
  },

  {
    slug: "soralink",
    name: "Soralink",
    type: "Full-Stack Social Media Web App",
    category: "Frontend Development + Backend",
    status: "Live",
    year: "2024",
    role: "Solo — Full-Stack Development",
    builtAs: "Database Course Project (turned into a real product)",
    tech: ["HTML", "CSS", "React", "PostgreSQL", "Supabase", "Railway"],
    liveUrl: "https://db-final-project-ten.vercel.app",
    summary:
      "A full-stack social media platform where users can post, add friends, message each other, and play games together.",
    problem:
      "Build a course project that worked like a real, usable social product — not a minimal demo.",
    result:
      "A working, deployed full-stack social app spanning frontend, backend, and database.",
    featured: true,
    caseStudy: [
      {
        heading: "Context",
        body: [
          "Soralink began as a university database course project and grew into a real, working social product.",
          "Where the assignment only required demonstrating database design and querying, the goal here was to ship something people could actually use.",
        ],
      },
      {
        heading: "The Problem",
        body: [
          "The course required a project proving real database design and querying. Building something minimal would have met the brief — but the harder, more valuable challenge was a full social product: authentication, a live feed, friendships, real-time messaging, and game state, all kept consistent across a full stack.",
        ],
      },
      {
        heading: "The Solution",
        body: [
          "Soralink is a social media web app with user authentication, a post feed, a friend system, real-time messaging, and built-in mini-games. The frontend is deployed on Vercel, the backend on Railway, and the PostgreSQL database on Supabase.",
        ],
        bullets: [
          "Designed the full database schema from scratch — users, posts, friendships, messages, game sessions",
          "Used Supabase for real-time features such as messaging",
          "Separated frontend (Vercel) and backend (Railway) for scalability",
          "Built the UI in React for a fast, dynamic experience without full page reloads",
        ],
      },
      {
        heading: "Technical Highlight",
        body: [
          "Managing relational data across users, posts, friendships, and game state in PostgreSQL — and keeping it consistent across the full stack — was the core engineering challenge.",
        ],
      },
      {
        heading: "Results",
        body: [
          "A working, deployed full-stack social app — built as a university project but functioning like a real product. It demonstrates the ability to handle both frontend and backend, design a relational database, and ship to production.",
        ],
      },
    ],
    cover: {
      src: "/images/projects/soralink/cover.png",
      alt: "Soralink sign-in screen — 'Welcome to Sora Link', with a sign-in card and the Connect / Share / Play tagline",
    },
    gallery: [
      {
        src: "/images/projects/soralink/01.png",
        alt: "Soralink home feed showing posts from users with like, comment, and share actions",
      },
      {
        src: "/images/projects/soralink/02.png",
        alt: "Soralink profile page showing post count, friends, join date, and a user's posts",
      },
      {
        src: "/images/projects/soralink/03.png",
        alt: "Soralink games section with TicTacToe, Snake, and Hangman cards",
      },
      {
        src: "/images/projects/soralink/04.png",
        alt: "Soralink messaging view with a conversation list and a notifications panel",
      },
    ],
    screenshotsNeeded: [
      "Login / signup screen",
      "Main feed / home page",
      "Friend system or profile page",
      "Messaging interface",
      "Games section (if visually interesting)",
      "Mobile view",
    ],
  },

  {
    slug: "daijoubu",
    name: "Daijoubu",
    type: "UI/UX Design (Figma)",
    category: "UI/UX Design",
    status: "Design Only (Figma prototype)",
    year: "2024",
    role: "Team Designer",
    builtAs: "Hackathon Project — ITU University",
    achievement: "🏆 Runner-Up",
    tech: ["Figma"],
    liveUrl: null,
    // TODO: Confirm this Figma prototype link is public before sharing widely.
    figmaUrl:
      "https://www.figma.com/design/G2xjIuR0jgDMdNN7OpeykW/Silksong?node-id=0-1",
    summary:
      "A health app UI/UX design that won runner-up at ITU University's hackathon — making personal health tracking feel calm and approachable.",
    problem:
      "Most health apps feel clinical and anxiety-inducing rather than supportive.",
    result:
      "Runner-up at the ITU University hackathon, praised for UI clarity and user flow.",
    featured: true,
    caseStudy: [
      {
        heading: "Context",
        body: [
          'Daijoubu (Japanese for "it\'s okay") is a health app concept designed by our team for ITU University\'s hackathon.',
          "The brief: design a health app that users would actually want to open every day — one that felt supportive rather than judgmental.",
        ],
      },
      {
        heading: "The Problem",
        body: [
          "Most health apps feel clinical, overwhelming, or anxiety-inducing. People download them, feel judged by the data, and stop opening them. The design challenge was emotional as much as visual: make tracking your health feel calm and gentle.",
        ],
      },
      {
        heading: "The Solution",
        body: [
          "We designed a complete experience focused on gentle, daily wellness tracking — covering onboarding, a daily health dashboard, habit tracking, mood logging, and progress summaries, all in a calm, minimal visual style.",
        ],
        bullets: [
          "Chose a soft, warm color palette to reduce the clinical anxiety around health data",
          "Designed for one-thumb mobile use — every key action reachable without stretching",
          "Kept the information hierarchy minimal — one focus per screen",
          "Documented a consistent design system: components, colors, typography, and spacing",
        ],
      },
      {
        heading: "Results",
        body: [
          "Daijoubu won runner-up at the ITU University hackathon. The judges highlighted the clarity of the UI and the thoughtfulness of the user flow.",
        ],
      },
    ],
    cover: {
      src: "/images/projects/daijoubu/cover.png",
      alt: "Daijoubu splash screen — the app name 大丈夫 / DAIJOBU on the warm coral brand color",
      ratio: "portrait",
    },
    gallery: [
      {
        src: "/images/projects/daijoubu/01.png",
        alt: "Daijoubu home dashboard — a daily medication schedule with a streak counter and a friendly mascot",
        ratio: "portrait",
      },
      {
        src: "/images/projects/daijoubu/02.png",
        alt: "Daijoubu sign-in screen",
        ratio: "portrait",
      },
      {
        src: "/images/projects/daijoubu/03.png",
        alt: "Daijoubu Emergency SOS screen — an active alert with heart rate, SpO₂, and an escalation timeline",
        ratio: "portrait",
      },
    ],
    screenshotsNeeded: [
      "Cover frame / hero mockup",
      "Onboarding screens",
      "Main dashboard",
      "Habit or mood tracking screen",
      "Component overview (if available)",
    ],
  },

  {
    slug: "ipfs-file-storage",
    name: "IPFS File Storage System",
    type: "Desktop Application",
    category: "Software Engineering",
    status: "Completed (not publicly deployed)",
    year: "2024",
    role: "Team Project",
    builtAs: "Semester Project",
    tech: ["Java", "JavaFX"],
    liveUrl: null,
    summary:
      "A desktop implementation of an InterPlanetary File System (IPFS) — a distributed, decentralized file storage system built in Java.",
    problem:
      "Centralized file storage fails when a single server goes down.",
    result:
      "A working desktop app implementing core IPFS concepts from scratch.",
    featured: false,
    caseStudy: [
      {
        heading: "Context",
        body: [
          "A team semester project: implement the core ideas behind IPFS (the InterPlanetary File System) as a working desktop application in Java — without leaning on existing IPFS libraries.",
        ],
      },
      {
        heading: "The Problem",
        body: [
          "Traditional file storage is centralized — one server goes down and files are lost. IPFS solves this by distributing files across a peer-to-peer network. The challenge was implementing content addressing, distributed storage, and file retrieval from scratch.",
        ],
      },
      {
        heading: "The Solution",
        body: [
          "We built a desktop application with Java and JavaFX that lets users upload files, distributes them across a simulated peer-to-peer network using content-based hashing, and retrieves them without any central server.",
        ],
        bullets: [
          "Used content-addressed storage — files identified by hash, not location",
          "Built a peer-to-peer simulation within the app",
          "Used JavaFX for a usable desktop GUI",
          "Collaborated as a team via Git",
        ],
      },
      {
        heading: "Results",
        body: [
          "We successfully implemented the core IPFS concepts in a working desktop application — demonstrating an understanding of distributed systems, data structures, and lower-level software engineering beyond typical frontend work.",
        ],
      },
    ],
    screenshotsNeeded: [
      "Application home / dashboard",
      "File upload flow",
      "File retrieval / network view",
      "Any interesting technical UI",
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured);
