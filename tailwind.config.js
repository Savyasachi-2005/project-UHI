import animate from 'tailwindcss-animate'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bgPrimary: 'var(--bg-primary)',
        bgSecondary: 'var(--bg-secondary)',
        surfaceElevated: 'var(--surface-elevated)',
        antiqueGold: 'var(--antique-gold)',
        mutedGold: 'var(--muted-gold)',
        warmIvory: 'var(--warm-ivory)',
        textSecondary: 'var(--text-secondary)',
        textMuted: 'var(--text-muted)',
        borderGoldAlpha: 'var(--border-gold-alpha)',
        border: 'var(--border)',
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        primary: {
          DEFAULT: 'var(--primary)',
          foreground: 'var(--primary-foreground)',
        },
        muted: {
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted-foreground)',
        },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'ui-serif', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'SFMono-Regular'],
      },
      boxShadow: {
        goldSoft: '0 0 0 1px var(--border-gold-alpha), 0 10px 30px rgba(0, 0, 0, 0.35)',
      },
    },
  },
  plugins: [animate],
}
