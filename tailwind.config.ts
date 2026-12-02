import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#172b44",
        line: "#627e9d",
        graphite: {
          950: "#f4f7fb",
          900: "#edf3fa",
          850: "#e7eff8",
          800: "#dce8f5",
          700: "#c3d3e5",
        },
        cleanroom: {
          blue: "#19549e",
          teal: "#1b635f",
          steel: "#445972",
          silver: "#243c56",
        },
        signal: {
          amber: "#f2c14e",
        },
      },
      fontFamily: {
        display: ["Inter", "IBM Plex Sans", "sans-serif"],
        body: ["Inter", "IBM Plex Sans", "Arial", "sans-serif"],
        mono: ["IBM Plex Mono", "Consolas", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(77, 163, 255, 0.18), 0 16px 48px rgba(0, 0, 0, 0.32)",
      },
      backgroundImage: {
        "lab-grid":
          "linear-gradient(rgba(77,163,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(77,163,255,0.07) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
