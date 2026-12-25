/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "var(--font-devanagari)", "system-ui", "sans-serif"],
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
      },
      colors: {
        primary: {
          DEFAULT: "#0F766E",
          dark: "#0F172A",
          light: "#F8FAFC",
          emerald: "#10B981",
        },
        slate: {
          50: "#F8FAFC",
          100: "#F1F5F9",
          200: "#E2E8F0",
          300: "#CBD5E1",
          400: "#A3B7D9",
          500: "#748297",
          600: "#506B76",
          700: "#334155",
          800: "#1E293B",
          900: "#111827",
        },
        emerald: {
          50: "#F0FDF4",
          100: "#D9F9EC",
          200: "#B5F3D4",
          300: "#81E18A",
          400: "#6EE7B7",
          500: "#10B981",
          600: "#059669",
          700: "#047857",
          800: "#036953",
          900: "#025744",
        },
      },
    },
  },
  plugins: [],
}