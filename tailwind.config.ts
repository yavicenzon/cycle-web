import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
          800: "#166534",
          900: "#14532d",
          950: "#052e16",
        },
        earth: {
          50: "#fdf8f0",
          100: "#faecd8",
          200: "#f5d5ab",
          300: "#edb872",
          400: "#e4973c",
          500: "#dc7e1e",
          600: "#c56314",
          700: "#a44b13",
          800: "#853c17",
          900: "#6d3215",
          950: "#3b1807",
        },
        leaf: {
          DEFAULT: "#2d6a4f",
          light: "#52b788",
          dark: "#1b4332",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-delay": "float 6s ease-in-out 2s infinite",
        "float-delay-2": "float 6s ease-in-out 4s infinite",
        sway: "sway 4s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        leaf: "leafFall 8s linear infinite",
        "leaf-2": "leafFall 10s linear 2s infinite",
        "leaf-3": "leafFall 12s linear 4s infinite",
        "pulse-green": "pulseGreen 2s ease-in-out infinite",
        "bounce-slow": "bounce 3s ease-in-out infinite",
        "grow-shrink": "growShrink 4s ease-in-out infinite",
        wiggle: "wiggle 2.5s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        sway: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        leafFall: {
          "0%": { transform: "translateY(-10%) rotate(0deg)", opacity: "1" },
          "100%": { transform: "translateY(110vh) rotate(360deg)", opacity: "0" },
        },
        pulseGreen: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(34,197,94,0.4)" },
          "50%": { boxShadow: "0 0 0 20px rgba(34,197,94,0)" },
        },
        growShrink: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.08)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-4deg)" },
          "50%": { transform: "rotate(4deg)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

export default config;
