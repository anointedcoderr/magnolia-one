/** @type {import('tailwindcss').Config} */
// MAGNOLIA ONE design tokens | Anointed Coder
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#15171A',
        background: '#FAF8F4',
        surface: '#FFFFFF',
        'surface-warm': '#F3EFE7',
        muted: '#6B665C',
        divider: '#E6E1D6',
        primary: '#C5A253',
        'primary-dark': '#A8863B',
        'primary-light': '#D9BE7E',
        gold: '#C5A253',
        'gold-dark': '#A8863B',
        'gold-light': '#D9BE7E',
        deep: '#111316',
        'deep-soft': '#1B1D20',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { wide2: '0.18em', wider2: '0.24em' },
      borderRadius: { '2.5xl': '1.25rem', '4xl': '2rem', '5xl': '2.5rem' },
      boxShadow: {
        soft: '0 18px 50px -20px rgba(21,23,26,0.25)',
        gold: '0 14px 40px -12px rgba(197,162,83,0.45)',
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
      },
    },
  },
  plugins: [],
}
