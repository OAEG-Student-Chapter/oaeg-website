import daisyui from "daisyui";
import tailwindcssTypography from "@tailwindcss/typography";

/** @type {import('tailwindcss').Config} */
const config = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      colors: {
        "theme-yellow": "rgb(var(--rgb-theme-yellow) / <alpha-value>)",
        "theme-maroon": "rgb(var(--rgb-theme-maroon) / <alpha-value>)",
        "maroon-deep": "rgb(var(--rgb-maroon-deep) / <alpha-value>)",
        primary: "rgb(var(--rgb-theme-yellow) / <alpha-value>)",
        "primary-dark": "rgb(var(--rgb-theme-maroon) / <alpha-value>)",
        "surface-stone": "rgb(var(--rgb-surface-stone) / <alpha-value>)",
        "surface-border": "rgb(var(--rgb-surface-border) / <alpha-value>)",
        ink: "rgb(var(--rgb-ink) / <alpha-value>)",
        "ink-muted": "rgb(var(--rgb-ink-muted) / <alpha-value>)",
        "white-mute": "#F4F4F4",
        "black-soft": "#222222",
      },
      spacing: {
        navbar: "var(--navbar-height)",
      },
    },
  },
  plugins: [tailwindcssTypography, daisyui],
};

export default config;
