import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/lib/projects";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MediaFrame } from "@/components/ui/MediaFrame";

// Pre-render every case study at build time (SSG).
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const project = getProject(params.slug);
  if (!project) return {};
  return {
    title: `${project.name} — ${project.type}`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.name} — ${project.type}`,
      description: project.summary,
      type: "article",
    },
  };
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="label">{label}</dt>
      <dd className="mt-2 text-sm text-text">{value}</dd>
    </div>
  );
}

export default function CaseStudyPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = getProject(params.slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <article>
      {/* Header */}
      <header className="container pt-40">
        <Link
          href="/work"
          className="text-sm text-muted transition-colors hover:text-text"
        >
          ← All work
        </Link>

        <div className="mt-8 flex flex-wrap gap-2">
          <Badge>{project.type}</Badge>
          <Badge>{project.category}</Badge>
          {project.achievement && <Badge highlight>{project.achievement}</Badge>}
        </div>

        <h1 className="mt-6 max-w-[16ch] text-balance text-4xl text-text sm:text-hero">
          {project.name}
        </h1>
        <p className="measure mt-6 text-lg text-muted">{project.summary}</p>

        <div className="mt-8 flex flex-wrap gap-4">
          {project.liveUrl && (
            <Button href={project.liveUrl}>Visit live site ↗</Button>
          )}
          {project.figmaUrl && (
            <Button
              href={project.figmaUrl}
              variant={project.liveUrl ? "secondary" : "primary"}
            >
              View Figma prototype ↗
            </Button>
          )}
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-8 border-y border-border py-8 sm:grid-cols-4">
          <MetaItem label="Role" value={project.role} />
          <MetaItem label="Year" value={project.year} />
          <MetaItem label="Built as" value={project.builtAs} />
          <MetaItem label="Status" value={project.status} />
        </dl>
      </header>

      {/* Hero image */}
      <div className="container mt-12">
        {project.cover?.ratio === "portrait" ? (
          <div className="mx-auto max-w-[340px]">
            <MediaFrame
              src={project.cover.src}
              ratio="portrait"
              fit="contain"
              priority
              alt={project.cover.alt}
              sizes="(max-width: 768px) 80vw, 340px"
            />
          </div>
        ) : (
          <MediaFrame
            src={project.cover?.src}
            ratio={project.cover?.ratio ?? "wide"}
            fit="contain"
            priority
            label={`${project.name} — hero image coming soon`}
            alt={project.cover?.alt ?? `${project.name} — main screenshot`}
            sizes="(max-width: 1280px) 100vw, 1240px"
          />
        )}
      </div>

      {/* Case study body */}
      <div className="container section-py">
        <div className="mx-auto flex max-w-3xl flex-col gap-16">
          {project.caseStudy.map((block) => (
            <section key={block.heading}>
              <h2 className="label">{block.heading}</h2>
              <div className="mt-5 flex flex-col gap-4 text-lg leading-relaxed text-muted">
                {block.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              {block.bullets && (
                <ul className="mt-6 flex flex-col gap-3">
                  {block.bullets.map((b, i) => (
                    <li key={i} className="flex gap-3 text-muted">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted/60"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section>
            <h2 className="label">Built with</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li key={t}>
                  <Badge>{t}</Badge>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {/* Screenshot gallery — real images when present, placeholders otherwise. */}
      <div className="container pb-20">
        <h2 className="text-2xl text-text">Screens</h2>
        {!project.gallery && (
          // TODO: replace placeholders by adding a `gallery` to this project in lib/projects.ts.
          <p className="mt-3 text-sm text-muted">Screenshots coming soon.</p>
        )}
        <div
          className={
            // Phone screens sit in a tighter multi-column grid; desktop shots in 2 columns.
            project.gallery?.every((s) => s.ratio === "portrait")
              ? "mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3"
              : "mt-8 grid gap-6 sm:grid-cols-2"
          }
        >
          {project.gallery
            ? project.gallery.map((shot) => (
                <MediaFrame
                  key={shot.src}
                  src={shot.src}
                  ratio={shot.ratio ?? "wide"}
                  fit="contain"
                  alt={shot.alt}
                  sizes={
                    shot.ratio === "portrait"
                      ? "(max-width: 640px) 50vw, 320px"
                      : "(max-width: 768px) 100vw, 50vw"
                  }
                />
              ))
            : project.screenshotsNeeded.map((label) => (
                <MediaFrame
                  key={label}
                  label={label}
                  alt={`${project.name} — ${label}`}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              ))}
        </div>
      </div>

      {/* CTA — flat */}
      <div className="container">
        <div className="flex flex-col items-start gap-6 border-t border-border py-16 md:flex-row md:items-center md:justify-between">
          <h2 className="text-balance text-2xl text-text sm:text-3xl">
            Want a project like this?
          </h2>
          <Button href="/contact" size="lg" className="shrink-0">
            Start a project like this →
          </Button>
        </div>
      </div>

      {/* Prev / next navigation */}
      <nav
        aria-label="Project navigation"
        className="container grid gap-4 pb-24 sm:grid-cols-2"
      >
        <Link
          href={`/work/${prev.slug}`}
          className="rounded-none border border-border p-6 transition-all duration-150 hover:-translate-y-1 hover:border-accent hover:shadow-hard"
        >
          <span className="label">← Previous</span>
          <p className="mt-2 text-lg text-text">{prev.name}</p>
        </Link>
        <Link
          href={`/work/${next.slug}`}
          className="rounded-none border border-border p-6 text-right transition-all duration-150 hover:-translate-y-1 hover:border-accent hover:shadow-hard"
        >
          <span className="label">Next →</span>
          <p className="mt-2 text-lg text-text">{next.name}</p>
        </Link>
      </nav>
    </article>
  );
}
