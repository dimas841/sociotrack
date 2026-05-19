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
        navy: {
          900: "#060e2b",
          800: "#0a1543",
          700: "#0d1e5c",
          600: "#1a2e7a",
          500: "#1e3a9e",
        },
        blue: {
          50: "#f0f6ff",
          100: "#daeaff",
          200: "#b3d4ff",
          400: "#4d9fff",
          500: "#1a70f5",
          600: "#1a56db",
          700: "#1442b5",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
