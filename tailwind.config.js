/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#0F172A",
          gold: "#F59E0B",
        },
      },
      boxShadow: {
        soft: "0 20px 60px -20px rgba(15, 23, 42, 0.25)",
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at top, rgba(245, 158, 11, 0.18), transparent 35%), linear-gradient(135deg, rgba(15, 23, 42, 1), rgba(30, 41, 59, 0.96))",
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
