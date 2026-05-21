import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        surface: "var(--surface)",
        "surface-soft": "var(--surface-soft)",
        "text-main": "var(--text-main)",
        "text-muted": "var(--text-muted)",
        accent: "var(--accent)",
        "accent-soft": "var(--accent-soft)",
        olive: "var(--olive)",
        wood: "var(--wood)",
        line: "var(--line)",
        danger: "var(--danger)"
      },
      boxShadow: {
        ember: "0 24px 80px rgba(215, 168, 95, 0.18)",
        glass: "0 28px 90px rgba(0, 0, 0, 0.42)"
      },
      backdropBlur: {
        glass: "18px"
      }
    }
  },
  plugins: []
};

export default config;
