/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Deep forest green borrowed from the reference screenshot (navbar, footer, primary buttons)
        primary: {
          50: '#e9f1ec',
          100: '#c9ddd1',
          200: '#a3c6af',
          300: '#6f9f80',
          400: '#2f6b4a',
          500: '#154430',
          600: '#123d2b',
          700: '#0f3324',
          800: '#0b281c',
          900: '#081e15',
          DEFAULT: '#123d2b',
        },
        // Warm muted gold accent used for ratings, badges, and secondary CTAs
        accent: {
          50: '#fbf6e9',
          100: '#f3e6bf',
          200: '#e9d08f',
          300: '#dcb758',
          400: '#cf9f33',
          500: '#b9872a',
          DEFAULT: '#cf9f33',
        },
        // Soft coral/red used for sale badges and discounted prices
        sale: {
          50: '#fdeeec',
          100: '#f8cfc8',
          400: '#e4572e',
          500: '#d8481e',
          DEFAULT: '#e4572e',
        },
        // Warm off-white background, never pure white, to keep the light minimalist feel
        cream: {
          DEFAULT: '#faf8f3',
          50: '#fffdfa',
          100: '#f4f1e9',
        },
        ink: {
          DEFAULT: '#132019',
          soft: '#4b5a52',
          muted: '#7c877f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 10px -2px rgba(18, 32, 25, 0.08)',
        'card-hover': '0 10px 24px -6px rgba(18, 32, 25, 0.14)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
}
