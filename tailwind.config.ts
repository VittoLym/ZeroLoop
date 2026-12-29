import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#050505',
        surface: {
          DEFAULT: '#0A0A0D',
          card: '#0F0F13',
          elevated: '#141419',
        },
        line: {
          DEFAULT: 'rgba(255, 255, 255, 0.08)',
          strong: 'rgba(255, 255, 255, 0.14)',
        },
        ink: {
          DEFAULT: '#F4F4F6',
          secondary: '#9CA3AF',
          muted: '#7E8694',
        },
        accent: {
          DEFAULT: '#8B5CF6',
          hover: '#7C3AED',
          deep: '#6D28D9',
          soft: '#A78BFA',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        container: '1240px',
      },
      transitionTimingFunction: {
        settle: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
} satisfies Config
