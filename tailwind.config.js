/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm neutral palette for Borrowed
        stone: {
          50:  '#fafaf9',
          100: '#f5f5f4',
          200: '#e7e5e4',
          300: '#d6d3d1',
          400: '#a8a29e',
          500: '#78716c',
          600: '#57534e',
          700: '#44403c',
          800: '#292524',
          900: '#1c1917',
        },
        olive: {
          50:  '#f7f8f0',
          100: '#ecf0d8',
          200: '#d8e2b2',
          300: '#bece84',
          400: '#a3b85c',
          500: '#7c9435',  // primary olive
          600: '#5f7228',
          700: '#4a591f',
          800: '#3b471a',
          900: '#323c18',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
