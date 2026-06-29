import type { Metadata } from "next";
import { services } from "@/lib/services";
import { Button } from "@/components/ui/Button";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Frontend development, UI/UX design, landing pages, and React web apps — clean, fast, purpose-built. Here's how Zeeshan Ahmad can help.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="container pt-40">
        <p className="label mb-6">Services</p>
        <h1 className="max-w-[14ch] text-balance text-4xl text-text sm:text-hero">
          How I can help.
        </h1>
        <p className="measure mt-6 text-lg text-muted">
          Clear, focused services — from a single landing page to a full React
          product. No bloated templates, no shortcuts.
        </p>
      </section>

      <section className="container section-py">
        <div className="border-t border-border">
          {services.map((service) => (
            <div
              key={service.slug}
              className="grid gap-6 border-b border-border py-10 md:grid-cols-[1.5fr_1fr] md:gap-16 md:py-14"
            >
              <div>
                <h2 className="text-2xl text-text">{service.title}</h2>
                <p className="mt-2 text-muted">{service.tagline}</p>
                <p className="measure mt-5 leading-relaxed text-muted/90">
                  {service.description}
                </p>
                <p className="mt-6 text-sm">
                  <span className="label mr-2">Best for</span>
                  <span className="text-text">{service.bestFor}</span>
                </p>
              </div>

              <div className="flex flex-col items-start gap-4 md:items-end md:text-right">
                <div>
                  <p className="label">Starting from</p>
                  {/* TODO: set real prices in lib/services.ts */}
                  <p className="mt-2 font-display text-xl font-extrabold text-text">
                    {service.startingFrom}
                  </p>
                </div>
                <Button href="/contact" variant="secondary">
                  Get started
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
