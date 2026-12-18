/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fdf9ef',
          100: '#faf0d9',
          200: '#f3dfae',
          300: '#eac778',
          400: '#e2ad4a',
          500: '#d4942b',
          600: '#b97521',
          700: '#95571c',
          800: '#7a451e',
          900: '#673a1c',
          950: '#3a1d0c',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
