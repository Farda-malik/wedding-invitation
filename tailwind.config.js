/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: "#4a0d1f",
          deep: "#2e0613",
          mid: "#6b1230",
          bright: "#7d1838",
          night: "#1c0309",
        },
        gold: {
          DEFAULT: "#d4af37",
          light: "#f3d98b",
          soft: "#e9c767",
          deep: "#b8882b",
        },
        cream: "#fbf4e6",
        ivory: "#f4eeda",
      },
      fontFamily: {
        script: ["'Great Vibes'", "cursive"],
        serif: ["'Cormorant Garamond'", "serif"],
        display: ["'Cinzel'", "serif"],
        body: ["'Jost'", "sans-serif"],
        quran: ["'Amiri Quran'", "'Amiri'", "serif"],
        naskh: ["'Amiri'", "serif"],
      },
    },
  },
  plugins: [],
};
