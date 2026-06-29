import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#050713",
        ink: "#090d1f",
        cyan: "#4de9ff",
        violet: "#8f5cff",
        ember: "#ffb86b"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        quantum: "0 0 48px rgba(77, 233, 255, 0.22)"
      }
    }
  },
  plugins: []
} satisfies Config;
