/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#D4AF37',
          dark: '#B8860B',
        },
        secondary: {
          DEFAULT: '#6B46C1',
          dark: '#5B3BA1',
        },
        accent: {
          rose: '#B76E79',
          champagne: '#F7E7CE',
          sage: '#9DC183',
        },
        navy: '#1A2238',
      },
      fontFamily: {
        heading: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
