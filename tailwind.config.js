/** @type {import('next').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "20px",
    },
    screens: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1200px',
    },
    fontFamily: {
      primary: ["var(--font-openSans)", "sans-serif"],
      serif: ["var(--font-serif)", "Georgia", "Cambria", "Times New Roman", "serif"],
    },
    extend: {
      colors: {
        paper: {
          bg: "#fcfbf9",
          card: "#ffffff",
          tint: "#f5f1ea",
          border: "#e7e2d9",
        },
        ink: {
          DEFAULT: "#1c1917",
          muted: "#57534e",
          faint: "#a8a29e",
        },
        accent: {
          DEFAULT: "#d9532f",
          hover: "#b83d1c",
          subtle: "#fbebe7",
        },
      },
      borderRadius: {
        DEFAULT: "0.375rem",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
