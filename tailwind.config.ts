import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        background: "hsl(var(--background) / <alpha-value>)",
        foreground: "hsl(var(--foreground) / <alpha-value>)",
        muted: "hsl(var(--muted) / <alpha-value>)",
        "muted-foreground": "hsl(var(--muted-foreground) / <alpha-value>)",
        border: "hsl(var(--border) / <alpha-value>)",
        card: "hsl(var(--card) / <alpha-value>)",
        accent: "hsl(var(--accent) / <alpha-value>)",
        "accent-foreground": "hsl(var(--accent-foreground) / <alpha-value>)",
        subtle: "hsl(var(--subtle) / <alpha-value>)",
        icon: "hsl(var(--icon) / <alpha-value>)",
        "btn-border": "hsl(var(--btn-border) / <alpha-value>)",
        input: "hsl(var(--input) / <alpha-value>)",
        "primary-hover": "hsl(var(--primary-hover) / <alpha-value>)",
        "inverse-hover": "hsl(var(--inverse-hover) / <alpha-value>)",
        ring: "hsl(var(--ring) / <alpha-value>)",
        steel: {
          DEFAULT: "hsl(var(--steel) / <alpha-value>)",
          strong: "hsl(var(--steel-strong) / <alpha-value>)",
          soft: "hsl(var(--steel-soft) / <alpha-value>)",
        },
        tint: "hsl(var(--tint) / <alpha-value>)",
        success: "hsl(var(--success) / <alpha-value>)",
        warning: "hsl(var(--warning) / <alpha-value>)",
        danger: "hsl(var(--danger) / <alpha-value>)",
        info: "hsl(var(--info) / <alpha-value>)",
        /** Theme-independent brand colours, for always-dark panels and artwork. */
        ink: { DEFAULT: "#0B0B0C", surface: "#171719" },
        snow: "#F5F5F4",
        /** Deep steel-navy: base of the brand panel (see .brand-panel). */
        deep: "#0E1C25",
        /** Neutral graphite: base of the graphite panel (see .graphite-panel). */
        graphite: "#161718",
        panel: "#242323",
        /** Steel-silver scale built from the brand silver and the steel reference palette. */
        silver: {
          50: "#F5F7F8",
          100: "#E6F0F2",
          200: "#CDDEE5",
          300: "#B4C9D2",
          400: "#9EBECB",
          500: "#7296A4",
          600: "#58798A",
          700: "#425B67",
          800: "#2C383E",
          900: "#1E2327",
          950: "#171719",
        },
      },
      ringColor: { DEFAULT: "hsl(var(--ring))" },
      ringOffsetColor: { DEFAULT: "hsl(var(--background))" },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgb(11 11 12 / 0.04), 0 8px 24px -12px rgb(11 11 12 / 0.12)",
        /** Hover lift: a restrained, steel-tinted shadow rather than a glow. */
        glow: "0 1px 2px rgb(11 11 12 / 0.05), 0 18px 40px -20px rgb(44 56 62 / 0.35)",
      },
      backgroundImage: {
        "grid-light":
          "linear-gradient(to right, rgb(44 56 62 / 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgb(44 56 62 / 0.05) 1px, transparent 1px)",
        "grid-dark":
          "linear-gradient(to right, rgb(255 255 255 / 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 0.05) 1px, transparent 1px)",
      },
      keyframes: {
        "gradient-pan": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "gradient-pan": "gradient-pan 8s ease infinite",
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
