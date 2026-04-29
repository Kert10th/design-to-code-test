import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        cream: "#fff7f0",
        offwhite: "#fffefc",
        gold: "#c49e78",
        "gold-dark": "#a07d57",
        ink: "#16191f",
        "ink-soft": "#1d2129",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "Georgia", "serif"],
        display: ["var(--font-aboreto)", "Aboreto", "serif"],
      },
      letterSpacing: {
        wide2: "0.16em",
      },
      maxWidth: {
        page: "1240px",
      },
    },
  },
  plugins: [],
};

export default config;
