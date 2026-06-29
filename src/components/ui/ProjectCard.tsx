import Link from "next/link";
import type { Project } from "@/types";
import { Badge } from "./Badge";
import { MediaFrame } from "./MediaFrame";

interface ProjectCardProps {
  project: Project;
}

const ArrowIcon = () => (
  <svg
    aria-hidden="true"
    className="h-4 w-4 transition-transform duration-base group-hover:translate-x-0.5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const ExternalIcon = () => (
  <svg
    aria-hidden="true"
    className="h-4 w-4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
);

/** Index-page project card — follows the blueprint's "Perfect Project Card" anatomy. */
export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-none border border-border bg-surface transition-all duration-150 ease-out hover:-translate-x-1 hover:-translate-y-1 hover:border-accent hover:shadow-hard">
      <div className="relative">
        <MediaFrame
          src={project.cover?.src}
          ratio="16/9"
          fit="contain"
          label={`${project.name} preview`}
          alt={project.cover?.alt ?? `${project.name} — ${project.type}`}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 640px"
        />
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-none border border-border bg-bg/85 px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-text backdrop-blur transition-colors hover:border-accent hover:text-accent"
          >
            Live demo
            <ExternalIcon />
          </a>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap gap-2">
          <Badge>{project.type}</Badge>
          {project.achievement && (
            <Badge highlight>{project.achievement}</Badge>
          )}
        </div>

        <h3 className="text-2xl text-text">
          <Link
            href={`/work/${project.slug}`}
            className="after:absolute after:inset-0"
          >
            {project.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm text-muted text-pretty">{project.problem}</p>

        <hr className="my-4 border-border" />

        <p className="text-sm text-text">
          <span className="label mr-1.5">Result</span>
          {project.result}
        </p>

        <div className="mt-5 flex items-center justify-between pt-1">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-accent">
            View case study
            <ArrowIcon />
          </span>
          <div className="flex flex-wrap justify-end gap-1.5">
            {project.tech.slice(0, 3).map((t) => (
              <span key={t} className="text-xs text-muted">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
