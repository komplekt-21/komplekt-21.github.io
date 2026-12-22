import type { Config } from "tailwindcss";

/**
 * Комплект 21 — Tailwind theme
 * Values come from styles/tokens.css. Change tokens first, not this file.
 *
 * Tailwind v3: theme.extend below.
 * Tailwind v4: @import "./styles/tokens.css"; then @theme inline { ... }
 *   see design-system.md → «Подключение».
 */
const config: Config = {
  content: [
    "./*.html",
    "./index.html",
    "./it.html",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./styles/**/*.html",
  ],
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "var(--space-gutter)",
        lg: "2rem",
      },
      screens: {
        sm: "40rem",
        md: "48rem",
        lg: "64rem",
        xl: "72rem",
        "2xl": "72rem",
      },
    },
    extend: {
      colors: {
        brand: {
          50: "var(--color-brand-50)",
          100: "var(--color-brand-100)",
          200: "var(--color-brand-200)",
          300: "var(--color-brand-300)",
          400: "var(--color-brand-400)",
          500: "var(--color-brand-500)",
          600: "var(--color-brand-600)",
          700: "var(--color-brand-700)",
          800: "var(--color-brand-800)",
          900: "var(--color-brand-900)",
          950: "var(--color-brand-950)",
          DEFAULT: "var(--color-brand-500)",
        },
        steel: {
          50: "var(--color-steel-50)",
          100: "var(--color-steel-100)",
          200: "var(--color-steel-200)",
          300: "var(--color-steel-300)",
          400: "var(--color-steel-400)",
          500: "var(--color-steel-500)",
          600: "var(--color-steel-600)",
          700: "var(--color-steel-700)",
          800: "var(--color-steel-800)",
          900: "var(--color-steel-900)",
          950: "var(--color-steel-950)",
          DEFAULT: "var(--color-steel-500)",
        },
        asphalt: {
          50: "var(--color-asphalt-50)",
          100: "var(--color-asphalt-100)",
          200: "var(--color-asphalt-200)",
          300: "var(--color-asphalt-300)",
          400: "var(--color-asphalt-400)",
          500: "var(--color-asphalt-500)",
          600: "var(--color-asphalt-600)",
          700: "var(--color-asphalt-700)",
          800: "var(--color-asphalt-800)",
          900: "var(--color-asphalt-900)",
          950: "var(--color-asphalt-950)",
          DEFAULT: "var(--color-asphalt-600)",
        },
        sand: {
          50: "var(--color-sand-50)",
          100: "var(--color-sand-100)",
          200: "var(--color-sand-200)",
          300: "var(--color-sand-300)",
          400: "var(--color-sand-400)",
          500: "var(--color-sand-500)",
          600: "var(--color-sand-600)",
          700: "var(--color-sand-700)",
          800: "var(--color-sand-800)",
          900: "var(--color-sand-900)",
          DEFAULT: "var(--color-sand-500)",
        },
        sky: {
          300: "var(--color-sky-300)",
          400: "var(--color-sky-400)",
          500: "var(--color-sky-500)",
        },
        bg: "var(--color-bg)",
        "bg-muted": "var(--color-bg-muted)",
        surface: "var(--color-surface)",
        "surface-raised": "var(--color-surface-raised)",
        ink: "var(--color-text)",
        muted: "var(--color-text-muted)",
        inverse: "var(--color-text-inverse)",
        line: "var(--color-border)",
        "line-strong": "var(--color-border-strong)",
        accent: {
          DEFAULT: "var(--color-accent)",
          hover: "var(--color-accent-hover)",
          active: "var(--color-accent-active)",
          subtle: "var(--color-accent-subtle)",
        },
        success: {
          DEFAULT: "var(--color-success-fg)",
          fg: "var(--color-success-fg)",
          bg: "var(--color-success-bg)",
          border: "var(--color-success-border)",
        },
        warning: {
          DEFAULT: "var(--color-warning-fg)",
          fg: "var(--color-warning-fg)",
          bg: "var(--color-warning-bg)",
          border: "var(--color-warning-border)",
        },
        danger: {
          DEFAULT: "var(--color-danger-fg)",
          fg: "var(--color-danger-fg)",
          bg: "var(--color-danger-bg)",
          border: "var(--color-danger-border)",
        },
        info: {
          DEFAULT: "var(--color-info-fg)",
          fg: "var(--color-info-fg)",
          bg: "var(--color-info-bg)",
          border: "var(--color-info-border)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        display: ["var(--font-display)"],
        mono: ["var(--font-mono)"],
      },
      fontSize: {
        display: [
          "var(--text-display)",
          {
            lineHeight: "var(--text-display-lh)",
            letterSpacing: "var(--text-display-ls)",
            fontWeight: "800",
          },
        ],
        h1: [
          "var(--text-h1)",
          {
            lineHeight: "var(--text-h1-lh)",
            letterSpacing: "var(--text-h1-ls)",
            fontWeight: "800",
          },
        ],
        h2: [
          "var(--text-h2)",
          {
            lineHeight: "var(--text-h2-lh)",
            letterSpacing: "var(--text-h2-ls)",
            fontWeight: "700",
          },
        ],
        h3: [
          "var(--text-h3)",
          {
            lineHeight: "var(--text-h3-lh)",
            letterSpacing: "var(--text-h3-ls)",
            fontWeight: "700",
          },
        ],
        h4: [
          "var(--text-h4)",
          {
            lineHeight: "var(--text-h4-lh)",
            letterSpacing: "var(--text-h4-ls)",
            fontWeight: "600",
          },
        ],
        h5: [
          "var(--text-h5)",
          {
            lineHeight: "var(--text-h5-lh)",
            letterSpacing: "var(--text-h5-ls)",
            fontWeight: "600",
          },
        ],
        "body-lg": [
          "var(--text-body-lg)",
          { lineHeight: "var(--text-body-lg-lh)", fontWeight: "400" },
        ],
        body: [
          "var(--text-body)",
          { lineHeight: "var(--text-body-lh)", fontWeight: "400" },
        ],
        "body-sm": [
          "var(--text-body-sm)",
          { lineHeight: "var(--text-body-sm-lh)", fontWeight: "400" },
        ],
        caption: [
          "var(--text-caption)",
          {
            lineHeight: "var(--text-caption-lh)",
            letterSpacing: "var(--text-caption-ls)",
            fontWeight: "600",
          },
        ],
        overline: [
          "var(--text-overline)",
          {
            lineHeight: "var(--text-overline-lh)",
            letterSpacing: "var(--text-overline-ls)",
            fontWeight: "700",
          },
        ],
        hero: [
          "var(--text-hero)",
          {
            lineHeight: "var(--text-hero-lh)",
            letterSpacing: "var(--text-hero-ls)",
            fontWeight: "800",
          },
        ],
        section: [
          "var(--text-section)",
          {
            lineHeight: "var(--text-section-lh)",
            letterSpacing: "var(--text-section-ls)",
            fontWeight: "700",
          },
        ],
      },
      fontWeight: {
        regular: "var(--font-weight-regular)",
        medium: "var(--font-weight-medium)",
        semibold: "var(--font-weight-semibold)",
        bold: "var(--font-weight-bold)",
        extrabold: "var(--font-weight-extrabold)",
      },
      spacing: {
        px: "var(--space-px)",
        0.5: "var(--space-0_5)",
        1: "var(--space-1)",
        1.5: "var(--space-1_5)",
        2: "var(--space-2)",
        2.5: "var(--space-2_5)",
        3: "var(--space-3)",
        4: "var(--space-4)",
        5: "var(--space-5)",
        6: "var(--space-6)",
        8: "var(--space-8)",
        10: "var(--space-10)",
        12: "var(--space-12)",
        16: "var(--space-16)",
        20: "var(--space-20)",
        24: "var(--space-24)",
        32: "var(--space-32)",
        gutter: "var(--space-gutter)",
        section: "var(--space-section)",
        "section-sm": "var(--space-section-sm)",
        header: "var(--header-height)",
      },
      maxWidth: {
        container: "var(--container-max)",
        narrow: "var(--container-narrow)",
      },
      borderRadius: {
        none: "var(--radius-none)",
        sm: "var(--radius-sm)",
        DEFAULT: "var(--radius-md)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
        full: "var(--radius-full)",
      },
      borderWidth: {
        hair: "var(--stroke-hair)",
        thin: "var(--stroke-thin)",
        mark: "var(--stroke-mark)",
      },
      boxShadow: {
        xs: "var(--shadow-xs)",
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
        focus: "var(--shadow-focus)",
      },
      outlineWidth: {
        hair: "var(--stroke-hair)",
        md: "var(--stroke-md)",
      },
      ringColor: {
        DEFAULT: "var(--color-ring)",
        focus: "var(--color-focus)",
      },
      transitionDuration: {
        fast: "var(--duration-fast)",
        md: "var(--duration-md)",
        slow: "var(--duration-slow)",
      },
      transitionTimingFunction: {
        out: "var(--ease-out)",
        "in-out": "var(--ease-in-out)",
      },
      zIndex: {
        base: "var(--z-base)",
        dropdown: "var(--z-dropdown)",
        sticky: "var(--z-sticky)",
        overlay: "var(--z-overlay)",
        modal: "var(--z-modal)",
        toast: "var(--z-toast)",
      },
      height: {
        "btn-sm": "var(--btn-height-sm)",
        "btn-md": "var(--btn-height-md)",
        "btn-lg": "var(--btn-height-lg)",
        control: "var(--control-height)",
        header: "var(--header-height)",
      },
      minHeight: {
        "btn-sm": "var(--btn-height-sm)",
        "btn-md": "var(--btn-height-md)",
        "btn-lg": "var(--btn-height-lg)",
        control: "var(--control-height)",
      },
    },
  },
  plugins: [],
};

export default config;
