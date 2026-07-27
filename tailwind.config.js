/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        // Palette officielle de l'église
        gold: {
          DEFAULT: "#b8860b",
          light: "#e9c46a",
          medium: "#c9a03d",
          soft: "#d4a33a",
          vibrant: "#dbb45c"
        },
        ink: {
          DEFAULT: "#1e2a2f",
          secondary: "#3e2c22"
        },
        cream: {
          DEFAULT: "#fefaf0",
          light: "#fffcf5"
        },
        border: "#f0e2c5",
        success: "#27ae60",
        danger: "#e74c3c",
        warning: "#f39c12"
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"]
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #b8860b, #d4a33a)"
      }
    }
  },
  plugins: []
};
