/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: '#030014',
        secondary: '#151312',
        accent: '#AB8BFF',
        light:{
          100: '#F5F5F5',
          200: '#E0E0E0',
          300: '#BDBDBD',
          400: '#9E9E9E',
          500: '#757575',
          600: '#616161',
          700: '#424242',
        },
        dark:{
          100: '#121212',
          200: '#1F1F1F',
          300: '#2D2D2D',
          400: '#3A3A3A',
          500: '#484848',
        }
      },
      
    },
  },
  plugins: [],
}
