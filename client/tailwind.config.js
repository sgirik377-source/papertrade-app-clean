/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './context/**/*.{js,jsx}'
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#0a0e1a',
          800: '#0d1117',
          700: '#161b27',
          600: '#1c2333',
          500: '#21262d',
          400: '#30363d'
        },
        brand: {
          primary: '#f0b90b',
          green: '#0ecb81',
          red: '#f6465d',
          blue: '#1890ff'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif']
      }
    }
  },
  plugins: []
};
