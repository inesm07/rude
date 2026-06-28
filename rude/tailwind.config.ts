import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bordeaux: {
          DEFAULT: "#5C1422",
          light: "#7C2233",
          dark: "#3D0D17",
        },
        ink: "#161311",
        cream: "#F7F2EA",
        sand: "#CBBDAC",
        stone: "#8A7C6E",
      },
      fontFamily: {
        display: ["var(--font-antonio)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        editorial: ["var(--font-cormorant)", "serif"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      maxWidth: {
        container: "1480px",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        lineGrow: {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.9s cubic-bezier(0.16,1,0.3,1) forwards",
        fadeIn: "fadeIn 1.1s ease forwards",
        lineGrow: "lineGrow 0.9s cubic-bezier(0.16,1,0.3,1) forwards",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.16,1,0.3,1)",
      },
    },
  },
  plugins: [],
};

export default config;
