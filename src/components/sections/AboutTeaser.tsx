import Link from "next/link";
import { MediaFrame } from "@/components/ui/MediaFrame";

export function AboutTeaser() {
  return (
    <section className="border-t border-border">
      <div className="container section-py">
        {/* Asymmetric: photo column is wider than the text column. */}
        <div className="grid items-center gap-12 md:grid-cols-[1.15fr_0.85fr] md:gap-20">
          {/* TODO: add a square profile photo at /images/profile.jpg and pass src. */}
          <MediaFrame
            ratio="4/3"
            label="Profile photo coming soon"
            alt="Zeeshan Ahmad"
            sizes="(max-width: 768px) 100vw, 55vw"
          />

          <div>
            <p className="label mb-6">About / 005</p>
            <h2 className="text-balance text-4xl text-text sm:text-5xl">
              Hi, I&rsquo;m Zeeshan.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              A frontend developer and UI/UX designer based in Pakistan. For two
              years I&rsquo;ve been building websites and digital products that
              are clean, fast, and easy to use — caring about the details most
              people skip.
            </p>
            <Link
              href="/about"
              className="group mt-8 inline-flex items-center gap-1.5 font-medium text-text transition-colors hover:text-accent-2"
            >
              Read more about me
              <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
