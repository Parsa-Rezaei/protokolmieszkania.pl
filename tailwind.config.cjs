/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./public/**/*.html', './public/assets/app.js'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f1f7f6',
          100: '#dcedea',
          200: '#b7dad4',
          500: '#2b8478',
          600: '#0f6e63',
          700: '#0c5a51',
          800: '#0b4a43',
          900: '#093b36'
        }
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif']
      }
    }
  },
  plugins: []
};
