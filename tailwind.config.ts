import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "surface-tint": "#924b2c",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#fef2e5",
        "surface-container-highest": "#ede1d4",
        "surface": "#fff8f4",
        "surface-bright": "#fff8f4",
        "on-surface-variant": "#54433d",
        "primary": "#8f482a",
        "secondary-fixed-dim": "#bec9c3",
        "background": "#fff8f4",
        "on-primary": "#ffffff",
        "surface-container": "#f8ece0",
        "on-surface": "#201b13",
        "primary-container": "#ad603f",
        "inverse-primary": "#ffb598",
        "primary-fixed": "#ffdbce",
        "inverse-surface": "#362f27",
        "outline-variant": "#d9c1b9",
        "primary-fixed-dim": "#ffb598",
        "secondary": "#56615c",
        "surface-container-high": "#f2e6da",
        "on-background": "#201b13",
        "inverse-on-surface": "#fbefe2",
        "surface-variant": "#ede1d4",
        "secondary-container": "#d7e2dc",
        "outline": "#87736c",
        "surface-dim": "#e4d8cc"
      },
      fontFamily: {
        heading: ["var(--font-heading)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        body: ["var(--font-sans)", "sans-serif"],
        label: ["var(--font-sans)", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0.125rem",
        "lg": "0.25rem",
        "xl": "0.5rem",
        "full": "0.75rem"
      }
    },
  },
  plugins: [],
};
export default config;
