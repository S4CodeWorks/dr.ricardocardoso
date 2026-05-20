/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy:  '#0f2d5e',
        navy2: '#1a4a8a',
        gold:  '#c8a84b',
        muted: '#5a6478',
        surface: '#f9fafb',
        line:  '#e4e9f2',
        wa:    '#25d366',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
