import type { Service } from "@/types";

/** Services from content.md §6. Prices are placeholders — see TODO below. */
export const services: Service[] = [
  {
    slug: "frontend-development",
    title: "Frontend Development",
    tagline: "Fast, clean websites built from scratch.",
    description:
      "You need a website that loads fast, looks sharp, and works on every device. I build it with semantic HTML, CSS, and JavaScript — no bloated templates, no shortcuts.",
    bestFor: "Small businesses, startups, personal brands",
    // TODO: Add a real price or keep "Request a quote".
    startingFrom: "Request a quote",
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    tagline: "Interfaces that make sense from the first click.",
    description:
      "I design in Figma — wireframes, prototypes, and pixel-perfect mockups. Clean layouts, clear hierarchy, and interactions that feel natural. You get files that are ready to hand off to any developer.",
    bestFor: "Founders, product teams, businesses redesigning their product",
    // TODO: Add a real price or keep "Request a quote".
    startingFrom: "Request a quote",
  },
  {
    slug: "landing-pages",
    title: "Landing Pages",
    tagline: "One page. One goal. Done right.",
    description:
      "A landing page that converts visitors into customers. Clear copy structure, fast load time, mobile-first layout, and a design that makes people trust you within seconds.",
    bestFor: "Product launches, Upwork/Fiverr gigs, startup MVPs",
    // TODO: Add a real price or keep "Request a quote".
    startingFrom: "Request a quote",
  },
  {
    slug: "react-web-apps",
    title: "React Web Apps",
    tagline: "From idea to working product.",
    description:
      "Need something more than a static site? I build interactive web apps with React — dashboards, social features, user authentication, database integration. Full product, not just a frontend.",
    bestFor: "Startup founders, semester/capstone projects turned real products",
    // TODO: Add a real price or keep "Request a quote".
    startingFrom: "Request a quote",
  },
];
