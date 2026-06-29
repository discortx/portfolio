import type { Metadata } from "next";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { CTABanner } from "@/components/sections/CTABanner";
import { site, skillGroups } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Zeeshan Ahmad — a frontend developer and UI/UX designer based in Pakistan, building clean, fast, and easy-to-use digital products.",
  alternates: { canonical: "/about" },
};

const BIO = [
  "Hi, I'm Zeeshan — a frontend developer and UI/UX designer based in Pakistan.",
  "For the past two years, I've been building websites and digital products that are clean, fast, and easy to use. I care about the details most people skip: the spacing that feels just right, the interaction that makes you smile, the layout that works perfectly on every screen.",
  "I started by learning on my own, and every project since has pushed me to get better — from simple landing pages to full-stack social apps to hackathon-winning UI designs. What drives me is the challenge of turning a blank canvas into something a real person actually wants to use.",
  "I work best with small businesses who need a proper web presence, founders building their first product, and anyone who values clean, purposeful design over visual noise.",
  "When I'm not coding or designing, I'm probably exploring new tools, studying interfaces I admire, or thinking about how to make the next project better than the last.",
];

const META = [
  { label: "Location", value: site.location },
  { label: "Timezone", value: "PKT (UTC+5)" },
  { label: "Working hours", value: site.workingHours },
];

export default function AboutPage() {
  return (
    <>
      <section className="container pt-40">
        <p className="label mb-6">About me</p>
        <h1 className="max-w-[18ch] text-balance text-4xl text-text sm:text-hero">
          Frontend developer who understands design.
        </h1>
      </section>

      {/* Asymmetric: text column larger than the photo/meta column. */}
      <section className="container section-py">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr] md:gap-20">
          <div className="order-2 space-y-6 text-lg leading-relaxed text-muted md:order-1">
            {BIO.map((para, i) => (
              <p key={i} className={i === 0 ? "text-text" : undefined}>
                {para}
              </p>
            ))}
          </div>

          <div className="order-1 md:order-2 md:sticky md:top-32 md:self-start">
            {/* TODO: add a square profile photo at /images/profile.jpg and pass src. */}
            <MediaFrame
              ratio="1/1"
              label="Profile photo coming soon"
              alt="Zeeshan Ahmad"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
            <dl className="mt-8 flex flex-col">
              {META.map((m) => (
                <div
                  key={m.label}
                  className="flex items-center justify-between border-t border-border py-3"
                >
                  <dt className="label">{m.label}</dt>
                  <dd className="text-sm text-text">{m.value}</dd>
                </div>
              ))}
              <div className="flex items-center justify-between border-t border-border py-3">
                <dt className="label">Status</dt>
                <dd className="flex items-center gap-2 text-sm text-accent">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  Available
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Skills — folded into About per the blueprint's IA. */}
      <section className="border-t border-border">
        <div className="container section-py">
          <h2 className="text-3xl text-text sm:text-4xl">Skills &amp; tools</h2>
          <p className="measure mt-4 text-lg text-muted">
            Honest proficiency levels — &ldquo;Familiar&rdquo; means I&rsquo;ve
            used it in a real project, &ldquo;Learning&rdquo; means I&rsquo;m
            actively building with it.
          </p>

          <div className="mt-16 grid gap-x-16 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <div key={group.category}>
                <h3 className="label pb-4">{group.category}</h3>
                <ul className="flex flex-col">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-baseline justify-between border-t border-border py-3"
                    >
                      <span className="text-text">{skill.name}</span>
                      {skill.level && (
                        <span className="font-mono text-xs text-muted">
                          {skill.level}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
