import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        terra: {
          50: "#faf6f2",
          100: "#f3e9df",
          200: "#e6d1bd",
          300: "#d6b294",
          400: "#c48f68",
          500: "#b7754b",
          600: "#a96140",
          700: "#8c4d37",
          800: "#724032",
          900: "#5d362b",
          950: "#321a15",
        },
        oliva: {
          50: "#f7f8f0",
          100: "#ebeedd",
          200: "#d8dfbe",
          300: "#bcc996",
          400: "#a0b271",
          500: "#849a53",
          600: "#667a3f",
          700: "#4f5f33",
          800: "#414d2c",
          900: "#384228",
          950: "#1c2312",
        },
      },
      fontFamily: {
        display: ["Georgia", "Cambria", "Times New Roman", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
