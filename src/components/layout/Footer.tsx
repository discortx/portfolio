import Link from "next/link";
import { navItems, site } from "@/lib/site";

interface SocialLink {
  label: string;
  href: string;
  icon: React.ReactNode;
}

function getSocials(): SocialLink[] {
  const links: SocialLink[] = [];
  if (site.socials.github)
    links.push({
      label: "GitHub",
      href: site.socials.github,
      icon: (
        <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.4 9.4 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.03 10.03 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
      ),
    });
  if (site.socials.linkedin)
    links.push({
      label: "LinkedIn",
      href: site.socials.linkedin,
      icon: (
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.64h.05c.53-1 1.83-2.05 3.76-2.05C20.6 8.59 22 10.3 22 13.5V21h-4v-6.66c0-1.59-.03-3.64-2.22-3.64-2.22 0-2.56 1.73-2.56 3.52V21H9V9Z" />
      ),
    });
  if (site.socials.upwork)
    links.push({
      label: "Upwork",
      href: site.socials.upwork,
      icon: (
        <path d="M18.6 5.5c-2.3 0-4 1.5-4.7 3.9-.7-1-1.2-2.3-1.5-3.5H9.7v4.6c0 1.5-.8 2.6-2.2 2.6S5.3 12 5.3 10.5V5.9H2.6v4.6c0 1.4.5 2.7 1.4 3.6.9.9 2 1.4 3.5 1.4 2.9 0 4.1-2.4 4.1-2.4.3 1.1.9 3 .9 3l-1.9 6.4h2.8l1.2-4.6c.9.6 2 1 3.2 1 2.9 0 5.3-2.4 5.3-5.5s-2.4-5.4-5.4-5.4Zm0 8.3c-1 0-1.9-.4-2.6-1.1l.3-1c.4-1.5 1.2-2.5 2.4-2.5 1.4 0 2.4 1.1 2.4 2.4s-1.1 2.2-2.5 2.2Z" />
      ),
    });
  if (site.socials.figma)
    links.push({
      label: "Figma",
      href: site.socials.figma,
      icon: (
        <path d="M9 2h3v6H9a3 3 0 1 1 0-6Zm3 0h0a3 3 0 0 1 0 6h-0V2Zm0 7h0a3 3 0 1 1 0 6h0V9ZM9 9h3v6H9a3 3 0 0 1 0-6Zm0 7h3v3a3 3 0 1 1-3-3Z" />
      ),
    });
  return links;
}

export function Footer() {
  const socials = getSocials();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="container py-16">
        {/* Big wordmark + contact */}
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="label mb-4">Get in touch</p>
            <a
              href={`mailto:${site.email}`}
              className="block font-display text-4xl uppercase leading-none text-text transition-colors hover:text-accent sm:text-6xl"
            >
              {site.email}
            </a>
          </div>

          <div className="flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-11 w-11 items-center justify-center border border-border text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <svg
                  aria-hidden="true"
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  {s.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Links + copyright */}
        <div className="mt-16 flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-text"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            © {year} {site.displayName} — Built in Pakistan
          </p>
        </div>
      </div>

      {/* Tagline marquee — brutalist signature strip. */}
      <div className="marquee border-t border-border py-5" aria-hidden="true">
        <div className="marquee__track">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="flex shrink-0 items-center">
              {Array.from({ length: 4 }).map((_, j) => (
                <span
                  key={j}
                  className="flex items-center font-display text-xl uppercase tracking-wide text-text"
                >
                  Clean code
                  <span className="mx-4 text-accent">◆</span>
                  Purposeful design
                  <span className="mx-4 text-accent">◆</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
