import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "../../packages/content/src/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        card: "rgb(var(--card) / <alpha-value>)",
        border: "rgb(var(--border) / <alpha-value>)",
        text: "rgb(var(--text) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        accent2: "rgb(var(--accent-2) / <alpha-value>)"
      },
      fontFamily: {
        sans: ["'Avenir Next'", "Avenir", "'Segoe UI'", "sans-serif"],
        display: ["'Space Grotesk'", "'Avenir Next Condensed'", "'Segoe UI'", "sans-serif"]
      },
      backgroundImage: {
        "mesh-dark":
          "radial-gradient(circle at 20% 20%, rgba(57, 197, 187, 0.18), transparent 28%), radial-gradient(circle at 80% 10%, rgba(104, 91, 255, 0.18), transparent 24%), radial-gradient(circle at 50% 80%, rgba(255, 156, 84, 0.12), transparent 28%)",
        "mesh-light":
          "radial-gradient(circle at 20% 20%, rgba(15, 118, 110, 0.14), transparent 28%), radial-gradient(circle at 80% 10%, rgba(79, 70, 229, 0.14), transparent 24%), radial-gradient(circle at 50% 80%, rgba(234, 88, 12, 0.12), transparent 28%)"
      },
      boxShadow: {
        glow: "0 24px 80px rgba(17, 24, 39, 0.35)"
      },
      animation: {
        float: "float 12s ease-in-out infinite",
        pulseLine: "pulseLine 3s ease-in-out infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -12px, 0)" }
        },
        pulseLine: {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "0.95" }
        }
      }
    }
  },
  plugins: []
};

export default config;
