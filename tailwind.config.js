/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Art direction: porcelain page, pale blush bands, warm near-black text, one warm taupe for action,
        // peach for small highlights only.
        page: '#FAF8F5',
        band: '#F1E9E4',
        ink: { DEFAULT: '#2A2422', muted: '#5F5450', soft: '#6E625D' },
        primary: { DEFAULT: '#6B5A50', dark: '#574940', deep: '#3E332D', tint: '#EFE6E0' },
        accent: { DEFAULT: '#E8B9A0', soft: '#F7E7DE', ink: '#8A4B2F' },
        line: '#E7DED7',
        rule: '#DDCFC6',
        field: '#A8978C',
        muted: '#F0ECE8',
        danger: { DEFAULT: '#A32727', soft: '#FBECEC' },
        warn: { DEFAULT: '#8A5300', soft: '#FFF4E0' },
      },
      fontFamily: {
        display: ['Jost', 'system-ui', 'sans-serif'],
        sans: ['Mulish', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        open: '0.04em',
        wide2: '0.16em',
        mark: '0.22em',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(42,36,34,0.04), 0 8px 24px -12px rgba(42,36,34,0.10)',
        lift: '0 2px 4px rgba(42,36,34,0.05), 0 24px 48px -24px rgba(42,36,34,0.22)',
      },
      maxWidth: { site: '76rem', menu: '44rem' },
      keyframes: {
        fade: { from: { opacity: '0' }, to: { opacity: '1' } },
        slidein: { from: { transform: 'translateX(100%)' }, to: { transform: 'translateX(0)' } },
      },
      animation: {
        fade: 'fade 200ms ease-out',
        slidein: 'slidein 200ms ease-out',
      },
    },
  },
  plugins: [],
}
