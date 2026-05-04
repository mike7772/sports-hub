/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    screens: {
      sm: '640px',
      md: '1270px',
      xl: '1536px',
      '2xl': '1920px',
    },
    extend: {},
  },
  plugins: [],
};
