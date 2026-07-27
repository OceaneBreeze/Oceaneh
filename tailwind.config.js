/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#FF6B00',
          50: '#FFF4EB',
          100: '#FFE4CC',
          200: '#FFC999',
          300: '#FFAD66',
          400: '#FF8C33',
          500: '#FF6B00',
          600: '#DB5A00',
          700: '#A84500',
          800: '#753000',
          900: '#421B00',
        },
        forest: {
          DEFAULT: '#1E5631',
          50: '#EAF5EE',
          100: '#CDE7D5',
          200: '#9CCFAC',
          300: '#6AB582',
          400: '#3C8D57',
          500: '#1E5631',
          600: '#194929',
          700: '#133821',
          800: '#0D2717',
          900: '#07160D',
        },
        cream: '#FFF9F4',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Bricolage Grotesque"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(15, 23, 42, 0.18)',
        glow: '0 12px 40px -10px rgba(255, 107, 0, 0.55)',
      },
      borderRadius: { '4xl': '2rem' },
      keyframes: {
        'fade-up': { '0%': { opacity: 0, transform: 'translateY(16px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        shimmer: { '100%': { transform: 'translateX(100%)' } },
      },
      animation: {
        'fade-up': 'fade-up .5s ease-out both',
        marquee: 'marquee 40s linear infinite',
        shimmer: 'shimmer 1.6s infinite',
      },
    },
  },
  plugins: [],
}
