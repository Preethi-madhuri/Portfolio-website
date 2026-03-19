/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand': {
          DEFAULT: '#60a5fa', // Light Blue
          light: '#93c5fd',
          dark: '#3b82f6',
        },
        'dark': {
          DEFAULT: '#1c1c1e', // Very dark background
          lighter: '#2c2c2e', // Card background
        }
      },
      fontFamily: {
        'heading': ['Oswald', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
