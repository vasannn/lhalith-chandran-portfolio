import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        graphite: {
          950: "#0d0f12",
          900: "#12161b",
          850: "#171c22",
          800: "#1d232b",
          700: "#2b343f",
        },
        cleanroom: {
          blue: "#4da3ff",
          teal: "#3ecfcf",
          steel: "#b9c3cf",
          silver: "#e5ebf2",
        },
        signal: {
          amber: "#f2c14e",
        },
      },
      fontFamily: {
        display: ["Space Grotesk", "IBM Plex Sans", "Inter", "sans-serif"],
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
