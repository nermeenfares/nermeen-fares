/** @type {import('tailwindcss').Config} */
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
      padding: "15px",
    },
      screens: {
       sm: '640px',
       md: '760px',
       lg: '960px',
       xl: '1200px'
      },
      fontFamily:{
        primary:"var(--font-openSans)"
      },
    
    extend: {
      colors:{
        primary: "#0b0d10",
        accent:{
          DEFAULT:"hsl(191, 85%, 33%)",
          hover:"#22d3ee",
          secondary:"hsl(172, 66%, 50%)"
        }
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}