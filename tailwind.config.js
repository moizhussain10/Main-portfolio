/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: '#A3B14B',
        'brand-hover': '#8f9c40',
        'brand-dark': '#5e6629',
        dark: '#050A06',
        'dark-card': '#132316',
        'dark-2': '#1C1917',
        light: '#FAFAF9',
        'text-main': '#1C1917',
        'text-sub': '#57534E',
        'text-3': '#78716C',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}