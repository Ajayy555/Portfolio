import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#07041a",
        ink: "#0d0825",
        // Primary vibrant accents
        cyan: "#22d3ee",
        violet: "#a855f7",
        ember: "#f59e0b",
        fuchsia: "#e879f9",
        rose: "#fb7185",
        emerald: "#34d399",
        // Deep backgrounds
        "deep-space": "#030014",
        "space-purple": "#0d0825",
        "space-blue": "#060b1e"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        quantum: "0 0 48px rgba(168, 85, 247, 0.3)",
        fuchsia: "0 0 40px rgba(232, 121, 249, 0.25)",
        cyan: "0 0 40px rgba(34, 211, 238, 0.25)"
      }
    }
  },
  plugins: []
} satisfies Config;
