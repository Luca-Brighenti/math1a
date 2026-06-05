import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        accent: "rgb(var(--accent-rgb) / <alpha-value>)",
        "accent-soft": "rgb(var(--accent-soft-rgb) / <alpha-value>)",
        border: "rgb(var(--border-rgb) / <alpha-value>)",
        background: "rgb(var(--bg-rgb) / <alpha-value>)",
        danger: "rgb(var(--danger-rgb) / <alpha-value>)",
        foreground: "rgb(var(--ink-rgb) / <alpha-value>)",
        ink: {
          DEFAULT: "rgb(var(--ink-rgb) / <alpha-value>)",
          muted: "rgb(var(--ink-muted-rgb) / <alpha-value>)"
        },
        locked: "rgb(var(--locked-rgb) / <alpha-value>)",
        primary: {
          DEFAULT: "rgb(var(--primary-rgb) / <alpha-value>)",
          dark: "rgb(var(--primary-dark-rgb) / <alpha-value>)",
          foreground: "rgb(var(--primary-ink-rgb) / <alpha-value>)"
        },
        review: "rgb(var(--review-rgb) / <alpha-value>)",
        rim: "rgb(var(--rim-rgb) / <alpha-value>)",
        success: "rgb(var(--success-rgb) / <alpha-value>)",
        surface: {
          DEFAULT: "rgb(var(--surface-rgb) / <alpha-value>)",
          alt: "rgb(var(--surface-alt-rgb) / <alpha-value>)",
          soft: "rgb(var(--surface-soft-rgb) / <alpha-value>)"
        },
        muted: {
          DEFAULT: "rgb(var(--surface-alt-rgb) / <alpha-value>)",
          foreground: "rgb(var(--ink-muted-rgb) / <alpha-value>)"
        }
      },
      fontFamily: {
        display: ["var(--font-display)", "var(--font-sans)", "Arial", "sans-serif"],
        sans: ["var(--font-sans)", "Inter", "Arial", "sans-serif"],
        mono: ["var(--font-mono)", "Consolas", "monospace"]
      },
      boxShadow: {
        card: "var(--card-shadow)",
        hero: "var(--hero-shadow)"
      },
      keyframes: {
        shake: {
          "0%, 100%": { transform: "translateX(0)" },
          "20%": { transform: "translateX(-5px)" },
          "40%": { transform: "translateX(5px)" },
          "60%": { transform: "translateX(-3px)" },
          "80%": { transform: "translateX(3px)" }
        }
      },
      animation: {
        shake: "shake 240ms ease-in-out"
      }
    }
  },
  plugins: []
};

export default config;
