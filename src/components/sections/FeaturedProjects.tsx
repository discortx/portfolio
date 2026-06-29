import Link from "next/link";
import { featuredProjects } from "@/lib/projects";
import { Badge } from "@/components/ui/Badge";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function FeaturedProjects() {
  return (
    <section className="container section-py">
      <SectionHeading
        eyebrow="Selected work / 001"
        title="Projects I'm proud of"
        subtitle="From production landing pages to a full-stack social app and an award-winning health app concept."
      />

      <div className="mt-20 flex flex-col gap-24 lg:gap-32">
        {featuredProjects.map((project, i) => {
          const reversed = i % 2 === 1;
          const num = String(i + 1).padStart(2, "0");
          return (
            <Reveal
              key={project.slug}
              as="article"
              className="grid items-center gap-8 lg:grid-cols-[55fr_45fr] lg:gap-16"
            >
              <Link
                href={`/work/${project.slug}`}
                className={cn("group block", reversed && "lg:order-2")}
                aria-label={`View ${project.name} case study`}
              >
                {project.cover?.ratio === "portrait" ? (
                  // Phone mockup — centered, not stretched across the column.
                  <div className="mx-auto max-w-[300px]">
                    <MediaFrame
                      src={project.cover.src}
                      ratio="portrait"
                      fit="contain"
                      alt={project.cover.alt}
                      sizes="(max-width: 1024px) 70vw, 300px"
                      className="transition-all duration-150 ease-out group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:border-accent group-hover:shadow-hard"
                    />
                  </div>
                ) : (
                  <MediaFrame
                    src={project.cover?.src}
                    ratio={project.cover?.ratio ?? "wide"}
                    fit="contain"
                    label={`${project.name} preview`}
                    alt={project.cover?.alt ?? `${project.name} — ${project.type}`}
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="transition-all duration-150 ease-out group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:border-accent group-hover:shadow-hard"
                  />
                )}
              </Link>

              <div className={cn(reversed && "lg:order-1")}>
                <div className="flex items-center gap-4">
                  <span className="font-display text-5xl leading-none text-border-hover">
                    {num}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <Badge>{project.type}</Badge>
                    {project.achievement && (
                      <Badge highlight>{project.achievement}</Badge>
                    )}
                  </div>
                </div>

                <h3 className="mt-6 text-4xl text-text">{project.name}</h3>
                <p className="measure mt-4 text-muted">{project.summary}</p>

                <dl className="mt-8 flex flex-col gap-3 border-t border-border pt-6 text-sm">
                  <div className="flex gap-4">
                    <dt className="label w-16 shrink-0 pt-0.5">Problem</dt>
                    <dd className="text-text">{project.problem}</dd>
                  </div>
                  <div className="flex gap-4">
                    <dt className="label w-16 shrink-0 pt-0.5">Result</dt>
                    <dd className="text-text">{project.result}</dd>
                  </div>
                </dl>

                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <Link
                    href={`/work/${project.slug}`}
                    className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-text transition-colors hover:text-accent"
                  >
                    View case study
                    <span className="transition-transform duration-150 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-text"
                    >
                      Live ↗
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-20 border-t border-border pt-8">
        <Link
          href="/work"
          className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-text transition-colors hover:text-accent"
        >
          See all projects
          <span className="transition-transform duration-150 group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>
    </section>
  );
}
