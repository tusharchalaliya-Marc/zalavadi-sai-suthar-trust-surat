/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#FDF8F9',
          100: '#F9EDF2',
          200: '#F3DAE6',
          300: '#E5B8CE',
          400: '#CE8AA9',
          500: '#B15C84',
          600: '#8F3964',
          700: '#671F3F',
          800: '#4A152D',
          900: '#360C1F',
          950: '#260514',
        },
        gold: {
          50: '#FBF9F6',
          100: '#F5EBE1',
          200: '#EBDCD0',
          300: '#E0CBB7',
          400: '#DDC3A5',
          500: '#CBAF8F',
          600: '#BA9A76',
          700: '#987856',
          800: '#785B3D',
          900: '#563E27',
          950: '#382616',
        },
        saffron: {
          500: '#F97316',
          600: '#EA580C',
          700: '#C2410C',
        }
      },
      fontFamily: {
        sans: ['"Noto Sans Gujarati"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        gujarati: ['"Noto Sans Gujarati"', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(54, 12, 31, 0.08)',
        'card': '0 2px 12px -2px rgba(54, 12, 31, 0.06), 0 1px 3px rgba(0,0,0,0.04)',
        'elevated': '0 10px 30px -5px rgba(54, 12, 31, 0.14), 0 4px 6px -2px rgba(0,0,0,0.05)',
      }
    },
  },
  plugins: [],
}
