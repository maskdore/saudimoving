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
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "#0D3B66", // Dark blue
          light: "#1E4D7B",
          dark: "#092C4F",
          50: "#E6EEF5",
          100: "#C0D5E8",
          200: "#97B9D9",
          300: "#6E9CCA",
          400: "#4B86BE",
          500: "#0D3B66",
          600: "#0B3559",
          700: "#092C4F",
          800: "#072442",
          900: "#051C36",
        },
        secondary: {
          DEFAULT: "#1A936F", // Teal
          light: "#25B589",
          dark: "#147A5C",
          50: "#E6F5F0",
          100: "#C0E6DA",
          200: "#97D6C2",
          300: "#6EC6AA",
          400: "#4BB996",
          500: "#1A936F",
          600: "#147A5C",
          700: "#0F6149",
          800: "#0A4836",
          900: "#052E22",
        },
        accent: {
          DEFAULT: "#F4D35E", // Amber
          light: "#F7DE7E",
          dark: "#F1C83E",
          50: "#FEFAEE",
          100: "#FCF3D5",
          200: "#FAECBB",
          300: "#F8E5A2",
          400: "#F6DE88",
          500: "#F4D35E",
          600: "#F1C83E",
          700: "#EEBE1F",
          800: "#D5A80F",
          900: "#B18C0C",
        },
        text: {
          primary: "#0F172A", // Very dark blue for primary text
          secondary: "#334155", // Dark slate for secondary text
          muted: "#64748B", // Slate for muted text
          light: "#F8FAFC", // Very light blue for text on dark backgrounds
        },
      },
      fontFamily: {
        tajawal: ["var(--font-primary)"],
        almarai: ["var(--font-secondary)"],
        cairo: ["var(--font-accent)"],
        changa: ["var(--font-display)"],
      },
      fontSize: {
        xs: ["0.75rem", { lineHeight: "1rem" }],
        sm: ["0.875rem", { lineHeight: "1.25rem" }],
        base: ["1rem", { lineHeight: "1.5rem" }],
        lg: ["1.125rem", { lineHeight: "1.75rem" }],
        xl: ["1.25rem", { lineHeight: "1.75rem" }],
        "2xl": ["1.5rem", { lineHeight: "2rem" }],
        "3xl": ["1.875rem", { lineHeight: "2.25rem" }],
        "4xl": ["2.25rem", { lineHeight: "2.5rem" }],
        "5xl": ["3rem", { lineHeight: "1" }],
        "6xl": ["3.75rem", { lineHeight: "1" }],
      },
    },
  },
  plugins: [],
};
export default config;
