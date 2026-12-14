/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Centralized CSS-variable driven theme tokens
        'theme-main': 'rgb(var(--cv-bg-main) / <alpha-value>)',
        'theme-section': 'rgb(var(--cv-bg-section) / <alpha-value>)',
        'theme-card': 'rgb(var(--cv-bg-card) / <alpha-value>)',
        'theme-elevated': 'rgb(var(--cv-bg-elevated) / <alpha-value>)',
        'theme-text': 'rgb(var(--cv-text-primary) / <alpha-value>)',
        'theme-secondary': 'rgb(var(--cv-text-secondary) / <alpha-value>)',
        'theme-muted': 'rgb(var(--cv-text-muted) / <alpha-value>)',
        'theme-border': 'rgb(var(--cv-border) / <alpha-value>)',
        'theme-border-strong': 'rgb(var(--cv-border-strong) / <alpha-value>)',

        // Fixed editorial & neon accent palette
        canvas: '#F5F5F0',
        ink: '#111111',
        'ink-deep': '#0A0A0A',
        lime: {
          DEFAULT: '#A3E635',
          hover: '#95D628',
        },
        muted: {
          DEFAULT: '#737373',
          accessible: '#575752',
          light: '#B8B8B0',
        },
        rule: '#D4D4CC',
        neonpurple: '#8B5CF6',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
