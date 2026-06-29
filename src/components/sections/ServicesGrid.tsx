import Link from "next/link";
import { services } from "@/lib/services";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServicesGrid() {
  return (
    <section className="border-t border-border">
      <div className="container section-py">
        <SectionHeading
          eyebrow="What I do / 002"
          title="Services"
          subtitle="From a single landing page to a full React product — here's how I can help."
        />

        <div className="mt-16 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
          {services.map((service, i) => (
            <div
              key={service.slug}
              className="group bg-bg p-8 transition-colors duration-150 hover:bg-surface"
            >
              <div className="flex items-baseline justify-between">
                <h3 className="text-3xl text-text transition-colors group-hover:text-accent">
                  {service.title}
                </h3>
                <span className="label text-border-hover">
                  0{i + 1}
                </span>
              </div>
              <p className="mt-3 text-muted">{service.tagline}</p>
              <p className="measure mt-5 text-sm leading-relaxed text-muted/90">
                {service.description}
              </p>
              <p className="mt-6 text-sm">
                <span className="label mr-2">Best for</span>
                <span className="text-text">{service.bestFor}</span>
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-text transition-colors hover:text-accent"
          >
            Explore services
            <span className="transition-transform duration-150 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
