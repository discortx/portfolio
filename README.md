# Zeeshan Ahmad — Portfolio

A personal portfolio for **Zeeshan Ahmad**, a frontend developer & UI/UX designer based in Pakistan.

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Dark, premium "Dark Precision" theme with an indigo accent. Designed to deploy on **Vercel**.

---

## Tech stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 14 (App Router, RSC, SSG) |
| Language | TypeScript |
| Styling | Tailwind CSS (design tokens in `tailwind.config.ts` + `src/styles/globals.css`) |
| Animation | Framer Motion (all motion respects `prefers-reduced-motion`) |
| Fonts | `next/font/google` — Inter (headlines **and** body), JetBrains Mono (code/labels) |
| Contact form | Resend (via `src/app/api/contact/route.ts`) |
| Hosting | Vercel |

> **Font note:** the site uses the "all-Inter" look — headlines are Inter **800** with tight tracking, body is Inter 400–600. The blueprint originally suggested Cabinet Grotesk, but Inter was chosen for a cleaner, more restrained feel. The display font is aliased to Inter via `--font-display` in `src/styles/globals.css`; to use a separate headline face, load it in `src/app/layout.tsx` and repoint that variable.

---

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.local.example .env.local
#    then fill in RESEND_API_KEY (see "Contact form" below)

# 3. Run the dev server
npm run dev          # http://localhost:3000

# 4. Production build
npm run build
npm run start
```

Requires **Node.js 18.17+**.

---

## Contact form (Resend)

The `/contact` form posts to `src/app/api/contact/route.ts`, which sends an email via [Resend](https://resend.com).

1. Create a free account at resend.com.
2. Add and verify a sending domain (or use the test `onboarding@resend.dev` sender for local testing).
3. Create an API key and put it in `.env.local`:

```env
RESEND_API_KEY=re_xxxxxxxxxxxx
CONTACT_TO_EMAIL=zeeshaanahmed8@gmail.com
CONTACT_FROM_EMAIL=Portfolio Contact <onboarding@resend.dev>
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

If `RESEND_API_KEY` is missing, the form fails gracefully with a friendly message (it won't crash). A honeypot field filters bots.

---

## Project structure

```
src/
├── app/
│   ├── layout.tsx              # root: fonts, Navbar, Footer, skip-link, JSON-LD, metadata
│   ├── page.tsx                # Home (10 sections)
│   ├── about/page.tsx          # About + skills
│   ├── work/page.tsx           # Projects index
│   ├── work/[slug]/page.tsx    # Case studies (SSG, 4 projects)
│   ├── services/page.tsx
│   ├── contact/page.tsx
│   ├── not-found.tsx           # custom 404
│   ├── api/contact/route.ts    # Resend handler
│   ├── sitemap.ts · robots.ts  # SEO
│   └── opengraph-image.tsx     # dynamic OG image
├── components/
│   ├── layout/                 # Navbar, Footer
│   ├── sections/               # one file per home section
│   └── ui/                     # Button, Badge, Card, ProjectCard, MediaFrame, etc.
├── lib/                        # site.ts, projects.ts, services.ts, utils.ts
├── styles/globals.css          # CSS variables + base styles
└── types/index.ts              # shared TypeScript types
```

Content lives in `src/lib/` (`site.ts`, `projects.ts`, `services.ts`) — edit data there, not in components.

---

## Deploying to Vercel

1. Push this repo to GitHub.
2. Import it in Vercel — it auto-detects Next.js.
3. Add the env vars from `.env.local.example` in **Project → Settings → Environment Variables** (set `NEXT_PUBLIC_SITE_URL` to your real domain).
4. Deploy.

---

## ✅ TODO before launch

These are the placeholders left in the code. Search the codebase for `TODO:` to jump to each.

### Personal info & links — `src/lib/site.ts`
- [ ] Add your **LinkedIn** URL (`socials.linkedin`)
- [ ] Add your **Upwork** profile URL (`socials.upwork`)
- [ ] Confirm the **Figma** link is the one you want public
- [ ] (Optional) Add an X/Twitter handle in `src/app/layout.tsx` (`twitter` metadata)
- [ ] Review the **stats** in `site.ts` — replace "100% Client Satisfaction" with a real Upwork rating once you have reviews

### Services & pricing — `src/lib/services.ts`
- [ ] Set real **"Starting from"** prices (currently "Request a quote")

### Projects — `src/lib/projects.ts`
- [ ] Confirm the **Daijoubu Figma** prototype link is public

### Images — `public/images/` (see `public/images/README.md`)
- [ ] Add a square **profile photo** → `public/images/profile.jpg`, then pass `src` to `<MediaFrame>` in `AboutTeaser.tsx` and `about/page.tsx`
- [ ] **PixelForge** screenshots (desktop 1440px, mobile 390px, hero, services, contact form)
- [ ] **Soralink** screenshots (login, feed, profile, messaging, games, mobile)
- [ ] **Daijoubu** Figma frames (cover, onboarding, dashboard, tracking, components)
- [ ] **IPFS File Storage** screenshots (home, upload, retrieval, technical UI)
- [ ] (Optional) Static OG fallback → `public/images/og-image.png`

### Environment / deploy
- [ ] `RESEND_API_KEY` in `.env.local` (and in Vercel)
- [ ] `NEXT_PUBLIC_SITE_URL` set to the real domain
- [ ] Connect a custom domain in Vercel

### Content to collect later (per content.md)
- [ ] 2–3 **testimonials** — then render `<TestimonialCard>` in `src/components/sections/Testimonials.tsx`
- [ ] (Optional) A downloadable **resume PDF** → `public/resume.pdf`

---

## Accessibility & performance notes

- Skip-to-content link, semantic landmarks, labelled inputs, visible focus rings.
- All animations gated behind `prefers-reduced-motion` (CSS + Framer Motion).
- `next/image` with explicit aspect ratios → no layout shift; fonts use `display: swap`.
- Mobile-first; tested layouts at 375 / 768 / 1280 / 1440px.

---

*Built from the design system in `portfolio-blueprint.md` and content in `content.md`.*
