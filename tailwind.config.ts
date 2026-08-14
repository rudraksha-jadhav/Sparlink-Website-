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
        background: "var(--background)",
        "background-secondary": "var(--background-secondary)",
        foreground: "var(--foreground)",
        muted: "var(--muted)",
        border: "var(--border)",
        accent: "var(--accent)",
      },
      fontFamily: {
        display: ["var(--font-bebas)", "sans-serif"],
        sans: ["var(--font-geist)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      spacing: {
        "safe-margin": "var(--safe-margin)",
        gutter: "24px",
        "section-gap": "128px",
      },
      animation: {
        "slow-scale": "slowScale 20s ease-in-out infinite alternate",
      },
      keyframes: {
        slowScale: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.04)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
