"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site";

const HEADLINE = "I build interfaces people actually enjoy using.";
const ACCENT_WORD = "enjoy"; // the one lime word

const ROLES = ["Frontend Developer", "UI / UX Designer", "React", "Clean Code"];

export function Hero() {
  const reduce = useReducedMotion();
  const words = HEADLINE.split(" ");

  const container: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduce ? 0 : 0.05, delayChildren: 0.05 },
    },
  };
  const word: Variants = {
    hidden: { y: reduce ? 0 : "0.9em", opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: reduce ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden">
      {/* Faint vertical grid lines. */}
      <div
        aria-hidden="true"
        className="grid-lines pointer-events-none absolute inset-0"
      />

      <div className="container relative flex flex-1 flex-col justify-center pb-12 pt-28">
        {/* Top meta row */}
        <div className="mb-10 flex items-center justify-between border-b border-border pb-4">
          <span className="label">{site.name}</span>
          <span className="label hidden sm:inline">Portfolio &rsquo;26</span>
          <span className="label flex items-center gap-2 text-accent">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-accent" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Available
          </span>
        </div>

        {/* Headline — huge Anton, words slide up, one lime word. */}
        <motion.h1
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-[14ch] text-5xl text-text sm:text-hero"
        >
          {words.map((w, i) => {
            const isAccent = w.toLowerCase().startsWith(ACCENT_WORD);
            return (
              <span key={i} className="inline-block overflow-hidden pb-[0.06em]">
                <motion.span
                  variants={word}
                  className={`inline-block ${isAccent ? "text-accent" : ""}`}
                >
                  {w}
                  {i < words.length - 1 ? " " : ""}
                </motion.span>
              </span>
            );
          })}
        </motion.h1>

        <p className="measure mt-8 text-lg text-muted">
          Frontend developer &amp; UI/UX designer. Two years of clean code,
          minimal design, and products built from scratch.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button href="/work" size="lg">
            View my work
          </Button>
          <Button href="/contact" variant="secondary" size="lg">
            Let&rsquo;s talk
          </Button>
        </div>
      </div>

      {/* Full-bleed marquee strip. */}
      <div
        className="marquee border-t border-border py-5"
        aria-label="Frontend Developer, UI/UX Designer, React, Clean Code"
      >
        <div className="marquee__track" aria-hidden="true">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="flex shrink-0 items-center">
              {ROLES.map((role) => (
                <span
                  key={role}
                  className="flex items-center font-display text-2xl uppercase tracking-wide text-text"
                >
                  {role}
                  <span className="mx-5 text-accent">◆</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
