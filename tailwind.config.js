/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        'mvn-blue': '#0047B3',
        'mvn-dark': '#012B6B',
        'mvn-red': '#D90429',
        'mvn-light': '#F5F7FA',
        'mvn-text': '#4B5563',
        'mvn-green': '#2ECC71',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
