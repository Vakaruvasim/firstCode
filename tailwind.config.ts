import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./store/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        window: "0 20px 60px rgba(0,0,0,0.35)",
      },
      colors: {
        glass: "rgba(255,255,255,0.10)",
      },
      keyframes: {
        pop: {
          "0%": { transform: "scale(0.98)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
      animation: {
        pop: "pop 120ms ease-out",
      },
    },
  },
  plugins: [],
};

export default config;

