/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Fraunces', '"Iowan Old Style"', 'Palatino', 'Georgia', 'serif'],
        sans: ['Inter', '-apple-system', '"Segoe UI"', 'Helvetica', 'Arial', 'sans-serif'],
      },
      colors: {
        sand: { 50: '#faf7f1', 100: '#f1e7d6', 200: '#e4dacb', 400: '#c99a63', 500: '#a67c52', 700: '#7c532e' },
        ink: '#211a13',
      },
      maxWidth: { site: '1280px' },
    },
  },
  plugins: [],
};
