/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['Quicksand', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
      },
      colors: {
        lavender: {
          50: '#faf7ff',
          100: '#f3ecff',
          200: '#e8d9ff',
          300: '#d4baff',
          400: '#bb8ff7',
          500: '#a060e6',
          600: '#8b4ad0',
          700: '#723aab',
          800: '#5d2f8a',
          900: '#4a266e',
          950: '#2e1649',
        },
        cream: {
          50: '#fffdfa',
          100: '#fdf6ec',
          200: '#f8ead2',
        },
        sage: {
          400: '#9caf88',
          500: '#7e9468',
          600: '#617a52',
        },
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-22px) rotate(8deg)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0) rotate(-6deg)' },
          '50%': { transform: 'translateY(-14px) rotate(6deg)' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.08)' },
        },
        bloom: {
          '0%': { transform: 'scale(0) rotate(-45deg)', opacity: '0' },
          '60%': { transform: 'scale(1.1) rotate(6deg)', opacity: '1' },
          '100%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0', transform: 'scale(0.4)' },
          '50%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        float: 'float 9s ease-in-out infinite',
        floatSlow: 'floatSlow 11s ease-in-out infinite',
        sway: 'sway 5s ease-in-out infinite',
        fadeUp: 'fadeUp 0.9s ease-out forwards',
        shimmer: 'shimmer 4s linear infinite',
        pulseSoft: 'pulseSoft 3s ease-in-out infinite',
        bloom: 'bloom 1s ease-out forwards',
        sparkle: 'sparkle 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
