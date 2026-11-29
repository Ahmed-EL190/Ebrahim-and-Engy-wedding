/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        arabic: ['Amiri', 'Noto Naskh Arabic', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      colors: {
        navy: { 950: '#060c1a', 900: '#0b1428', 800: '#121f3d' },
        gold: { 200: '#f6e3a8', 300: '#ecd08a', 400: '#d9b061', 500: '#c19443', 600: '#9a7130', 700: '#6f4f1f' },
        ivory: { 50: '#fdf8ec', 100: '#f7eedb', 200: '#efe1c3' },
      },
    },
  },
  plugins: [],
}
