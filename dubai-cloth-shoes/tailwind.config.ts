import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palette drawn from Multan's blue pottery: deep cobalt, turquoise, marigold glaze.
        ink: "#0e1a33",
        cobalt: { DEFAULT: "#1f3f94", dark: "#17306f", soft: "#e4eafa" },
        turquoise: { DEFAULT: "#1e9c97", dark: "#157874", soft: "#dff3f1" },
        marigold: { DEFAULT: "#f0a830", dark: "#c98412", soft: "#fdf0d6" },
        rose: { DEFAULT: "#d93a6a", soft: "#fde4ec" },
        mist: "#f2f5fa",
        whatsapp: { DEFAULT: "#1fa855", dark: "#178a45" },
      },
      fontFamily: {
        sans: ['"Segoe UI"', "system-ui", "-apple-system", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
        display: ['"Trebuchet MS"', '"Segoe UI"', "system-ui", "sans-serif"],
      },
      keyframes: {
        slideIn: { from: { transform: "translateX(100%)" }, to: { transform: "translateX(0)" } },
        riseIn: { from: { opacity: "0", transform: "translateY(16px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        fadeIn: { from: { opacity: "0" }, to: { opacity: "1" } },
      },
      animation: {
        "slide-in": "slideIn 0.28s ease-out",
        "rise-in": "riseIn 0.25s ease-out",
        "fade-in": "fadeIn 0.2s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
