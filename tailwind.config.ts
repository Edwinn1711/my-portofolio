import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      ink: "#050505",
      coal: "#111111",
      char: "#1B1B1B",
      // Secondary text on light backgrounds (6.9:1). On black, use it for lines only.
      graphite: "#555555",
      // Secondary text on black (about 7:1).
      mute: "#9A9C9F",
      silver: "#BFC1C4",
      light: "#D9D9D9",
      fog: "#E9E9E7",
      paper: "#F5F5F2",
      white: "#FFFFFF",
      // The current project's colour, set by an element with projectColors().
      project: "var(--project)",
      "on-project": "var(--on-project)",
      // Status only: a server or a check that works, or does not.
      up: "#22C55E",
      down: "#FF4B3E",
    },
    fontFamily: {
      display: ["var(--font-display)", "sans-serif"],
      sans: ["var(--font-body)", "sans-serif"],
      mono: ["var(--font-label)", "monospace"],
    },
    extend: {
      screens: {
        // Laptops tall enough for a project to fill the screen.
        stage: { raw: "(min-width: 1024px) and (min-height: 660px)" },
      },
      fontSize: {
        label: ["0.8125rem", { lineHeight: "1.5" }],
        lead: ["clamp(1.125rem, 0.95rem + 0.6vw, 1.5rem)", { lineHeight: "1.5" }],
        title: ["clamp(1.75rem, 1.2rem + 2vw, 3.25rem)", { lineHeight: "1.02", letterSpacing: "-0.035em" }],
        head: ["clamp(2.75rem, 1.2rem + 6vw, 7.5rem)", { lineHeight: "1.02", letterSpacing: "-0.05em" }],
      },
      transitionTimingFunction: { out: "cubic-bezier(0.16, 1, 0.3, 1)" },
    },
  },
  plugins: [],
};

export default config;
