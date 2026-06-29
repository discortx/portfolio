import type { Config } from "tailwindcss";

// Design tokens map directly to portfolio-blueprint.md → Palette A "Dark Precision"
// and PHASE 9 (Visual Design System). CSS variables live in src/styles/globals.css.
const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.5rem", // 24px — --container-padding
        lg: "2.5rem", // 40px — --grid-gutter-lg
      },
      screens: {
        "2xl": "1280px", // --container-max
      },
    },
    extend: {
      colors: {
        bg: "var(--color-bg)",
        surface: "var(--color-surface)",
        "surface-2": "var(--color-surface-2)",
        border: "var(--color-border)",
        "border-hover": "var(--color-border-hover)",
        text: "var(--color-text)",
        muted: "var(--color-muted)",
        accent: {
          DEFAULT: "var(--color-accent)",
          2: "var(--color-accent-2)",
        },
        ink: "var(--color-ink)",
        highlight: "var(--color-highlight)",
      },
      fontFamily: {
        // Loaded via next/font in app/layout.tsx and exposed as CSS variables.
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        // Type scale from the blueprint (clamp-based, mobile-first).
        xs: ["0.75rem", { lineHeight: "1rem" }],
        sm: ["0.875rem", { lineHeight: "1.25rem" }],
        base: ["1rem", { lineHeight: "1.6" }],
        lg: ["1.125rem", { lineHeight: "1.6" }],
        xl: ["1.25rem", { lineHeight: "1.5" }],
        "2xl": ["clamp(1.5rem, 4vw, 2rem)", { lineHeight: "1.25" }],
        "3xl": ["clamp(2rem, 5vw, 3rem)", { lineHeight: "1.15" }],
        "4xl": ["clamp(2.5rem, 7vw, 4.5rem)", { lineHeight: "1.05" }],
        "5xl": ["clamp(3rem, 8vw, 6rem)", { lineHeight: "0.9" }],
        hero: ["clamp(3.75rem, 13vw, 11rem)", { lineHeight: "0.84" }],
      },
      spacing: {
        // Extends Tailwind's default scale to match the blueprint's named steps.
        18: "4.5rem", // 72px
        22: "5.5rem", // 88px
      },
      borderRadius: {
        sm: "4px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        full: "9999px",
      },
      boxShadow: {
        sm: "0 1px 3px rgba(0,0,0,0.4)",
        md: "0 4px 16px rgba(0,0,0,0.5)",
        lg: "0 8px 32px rgba(0,0,0,0.6)",
        glow: "0 0 32px rgba(99,102,241,0.2)",
      },
      maxWidth: {
        container: "1280px",
      },
      transitionTimingFunction: {
        "ease-out-soft": "cubic-bezier(0, 0, 0.2, 1)",
        "ease-in-out-soft": "cubic-bezier(0.4, 0, 0.2, 1)",
        spring: "cubic-bezier(0.175, 0.885, 0.32, 1.275)",
      },
      transitionDuration: {
        fast: "100ms",
        base: "200ms",
        slow: "400ms",
        slower: "600ms",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "pulse-dot": {
          "0%": { boxShadow: "0 0 0 0 rgba(16,185,129,0.5)" },
          "70%": { boxShadow: "0 0 0 8px rgba(16,185,129,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(16,185,129,0)" },
        },
      },
      animation: {
        marquee: "marquee 35s linear infinite",
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
