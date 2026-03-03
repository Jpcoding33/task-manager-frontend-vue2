/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  darkMode: "class", // Enable class-based dark mode
  theme: {
    extend: {
      colors: {
        indigo: {
          500: "#6366f1",
          600: "#4f46e5",
        },
        purple: {
          500: "#a855f7",
          600: "#9333ea",
        },
        slate: {
          900: "#0f172a",
          800: "#1e293b",
          100: "#f1f5f9",
          50: "#f8fafc",
        },
      },
      backgroundImage: {
        "accent-gradient": "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
      },
      fontFamily: {
        outfit: ["Outfit", "sans-serif"],
      },
    },
  },
  plugins: [],
};
