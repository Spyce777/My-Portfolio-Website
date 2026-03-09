import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#121212",
        foreground: "#ffffff",
        card: "#1a1a1a",
        border: "#2a2a2a",
        accent: "#3a3a3a",
      },
      backgroundImage: {
        "hero-gradient": "radial-gradient(circle at 50% 50%, #2a2a2a 0%, #121212 100%)",
      },
      boxShadow: {
        "soft": "0 10px 30px -10px rgba(0, 0, 0, 0.5)",
        "inner-light": "inset 0 1px 0 0 rgba(255, 255, 255, 0.05)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular"],
      },
    },
  },
  plugins: [],
  darkMode: "class",
};
export default config;
