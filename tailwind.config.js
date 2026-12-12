/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        black: '#181717',
        darkBrown: '#2a2725',
        lightBrown: '#b1a696',
        white: '#f4efe7',
      },
      fontFamily: {
        sans: ["'Host Grotesk'", 'sans-serif'],
      },
    },
  },
  plugins: [],
};
