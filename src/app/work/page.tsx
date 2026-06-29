import type { Metadata } from "next";
import { projects } from "@/lib/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected projects by Zeeshan Ahmad — landing pages, a full-stack social app, an award-winning health app design, and a distributed file storage system.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <section className="container pt-40">
        <p className="label mb-6">Work</p>
        <h1 className="max-w-[16ch] text-balance text-4xl text-text sm:text-hero">
          Things I&rsquo;ve designed and built.
        </h1>
        <p className="measure mt-6 text-lg text-muted">
          Each project below is a full case study — the context, the problem, how
          I approached it, and the result.
        </p>
      </section>

      <section className="container section-py">
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 2) * 0.08}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
