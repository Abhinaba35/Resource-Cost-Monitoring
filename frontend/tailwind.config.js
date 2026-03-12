/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#ffffff",
        secondary: "#020617",
        glass: "rgba(15,15,15,0.65)",
      },
      boxShadow: {
        // simple soft shadows for cards/buttons
        card: "0 18px 40px rgba(0,0,0,0.55)",
        subtle: "0 1px 3px rgba(0,0,0,0.35)",
      },
      keyframes: {
        glow: {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
      },
      animation: {
        glow: "glow 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};