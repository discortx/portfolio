import type { Metadata } from "next";
import { ContactForm } from "@/components/ui/ContactForm";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell me about your project — I'll get back to you within 24 hours. Frontend development and UI/UX design for businesses and founders worldwide.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="container py-32">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <SectionReveal>
          <p className="label mb-6">Contact</p>
          <h1 className="text-balance text-4xl text-text sm:text-5xl">
            Let&rsquo;s build something together.
          </h1>
          <p className="mt-5 text-pretty text-lg text-muted">
            Tell me about your project — I&rsquo;ll get back to you within 24
            hours.
          </p>

          <dl className="mt-10 space-y-6">
            <div>
              <dt className="text-sm text-muted">Email</dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${site.email}`}
                  className="text-text transition-colors hover:text-accent-2"
                >
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Response time</dt>
              <dd className="mt-1 text-text">{site.responseTime}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Timezone</dt>
              <dd className="mt-1 text-text">{site.timezone}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Working hours</dt>
              <dd className="mt-1 text-text">{site.workingHours}</dd>
            </div>
            <div className="inline-flex items-center gap-2.5 rounded-none border border-border bg-surface px-4 py-2 font-mono text-xs uppercase tracking-wider text-accent">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-accent" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {site.availability}
            </div>
          </dl>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <div className="rounded-xl border border-border bg-surface p-6 sm:p-8">
            <ContactForm />
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
