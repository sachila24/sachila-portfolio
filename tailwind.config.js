/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--bg) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        card: 'rgb(var(--card) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        orange: '#f05a28',
        yellow: '#ffd23f',
        mint: '#9fdcb9',
        sky: '#9cc8ff',
        pink: '#ffb3c7',
        night: '#141414',
        cream: '#f4efe6',
      },
      fontFamily: {
        sans: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'hard-sm': '2px 2px 0 0 rgb(var(--ink))',
        hard: '4px 4px 0 0 rgb(var(--ink))',
        'hard-lg': '8px 8px 0 0 rgb(var(--ink))',
        night: '3px 3px 0 0 #141414',
      },
      animation: {
        marquee: 'marquee 35s linear infinite',
        'marquee-reverse': 'marquee 35s linear infinite reverse',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
