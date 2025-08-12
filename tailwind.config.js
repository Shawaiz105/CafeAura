// /** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        primaryColor: '#000000',
        secondaryColor: '#6f4f28',
        backgroundColor: '#a52a2a',
        headingColor: '#8b4513',
        paragraphColor: '#fff',
        mutedColor: '#3e2723'
      },
      fontFamily:{
        LogoFont:"Aloevera",
        'headingFont': ['serif'],
        'paragraphFont': ['sans-serif'],
      }
    },
  },
  plugins: [],
}

