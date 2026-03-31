import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "secondary": "#585e6c",
        "on-surface": "#191c1e",
        "surface": "#f7f9fb",
        "secondary-fixed-dim": "#c1c6d7",
        "surface-variant": "#e0e3e5",
        "tertiary-fixed-dim": "#ffb693",
        "on-error-container": "#93000a",
        "tertiary": "#81472a",
        "surface-bright": "#f7f9fb",
        "tertiary-fixed": "#ffdbcc",
        "on-tertiary-fixed-variant": "#6e381c",
        "on-secondary-fixed": "#161c27",
        "surface-container-lowest": "#ffffff",
        "on-background": "#191c1e",
        "error": "#ba1a1a",
        "error-container": "#ffdad6",
        "on-primary-container": "#c1ffff",
        "tertiary-container": "#9e5f40",
        "primary-fixed-dim": "#89d3d4",
        "on-tertiary-container": "#fff0eb",
        "primary": "#006162",
        "background": "#f7f9fb",
        "inverse-surface": "#2d3133",
        "outline-variant": "#bec9c8",
        "surface-container-highest": "#e0e3e5",
        "surface-container-high": "#e6e8ea",
        "inverse-on-surface": "#eff1f3",
        "primary-fixed": "#a5eff0",
        "secondary-container": "#dde2f3",
        "on-tertiary-fixed": "#351000",
        "on-tertiary": "#ffffff",
        "on-secondary-container": "#5e6473",
        "on-secondary": "#ffffff",
        "inverse-primary": "#89d3d4",
        "primary-container": "#2c7a7b",
        "surface-container-low": "#f2f4f6",
        "outline": "#6f7979",
        "on-error": "#ffffff",
        "secondary-fixed": "#dde2f3",
        "surface-dim": "#d8dadc",
        "on-surface-variant": "#3f4949",
        "on-primary": "#ffffff",
        "surface-tint": "#13696a",
        "on-primary-fixed": "#002020",
        "surface-container": "#eceef0",
        "on-secondary-fixed-variant": "#414754",
        "on-primary-fixed-variant": "#004f50"
      },
      fontFamily: {
        "headline": ["var(--font-sora)", "sans-serif"],
        "body": ["var(--font-inter)", "sans-serif"],
        "label": ["var(--font-inter)", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0.125rem",
        "lg": "0.25rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      animation: {
        'marquee-slow': 'marquee 40s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
};
export default config;
