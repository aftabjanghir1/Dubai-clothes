import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#211914", leather: "#493326", bronze: "#A77B50", cream: "#F6F1E9", sand: "#E8DED1" }, fontFamily: { sans: ["Arial", "sans-serif"] } } },
  plugins: []
};
export default config;