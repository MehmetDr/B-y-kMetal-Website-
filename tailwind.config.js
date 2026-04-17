/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // ─── Color Palette ───────────────────────────────────────────────
      colors: {
        // Deep industrial dark tones
        'industrial': {
          950: '#0a0a0a',
          900: '#141414',
          800: '#1e1e1e',
          750: '#242424',
          700: '#2d2d2d',
          600: '#3a3a3a',
          500: '#525252',
          400: '#737373',
          300: '#a3a3a3',
        },
        // Metallic silver tones
        'metal': {
          DEFAULT: '#94a3b8',
          50:  '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
        },
        // Accent: Industrial Orange (CTA, highlights)
        'accent-orange': {
          DEFAULT: '#f97316',
          50:  '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
        },
        // Accent: Eco Green (recycling, environment)
        'accent-green': {
          DEFAULT: '#22c55e',
          50:  '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
        },
      },

      // ─── Typography ──────────────────────────────────────────────────
      fontFamily: {
        heading: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        body:    ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'Consolas', 'monospace'],
      },
      fontSize: {
        'display-2xl': ['clamp(3rem, 8vw, 6rem)', { lineHeight: '1', letterSpacing: '0.02em' }],
        'display-xl':  ['clamp(2.5rem, 6vw, 4.5rem)', { lineHeight: '1.05', letterSpacing: '0.02em' }],
        'display-lg':  ['clamp(2rem, 5vw, 3.5rem)', { lineHeight: '1.1', letterSpacing: '0.01em' }],
        'display-md':  ['clamp(1.5rem, 4vw, 2.5rem)', { lineHeight: '1.15' }],
      },

      // ─── Gradients ───────────────────────────────────────────────────
      backgroundImage: {
        'gradient-industrial':   'linear-gradient(135deg, #141414 0%, #1e1e1e 50%, #141414 100%)',
        'gradient-dark':         'linear-gradient(180deg, #0a0a0a 0%, #141414 100%)',
        'gradient-hero':         'linear-gradient(to bottom, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0.92) 100%)',
        'gradient-orange':       'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
        'gradient-orange-soft':  'linear-gradient(135deg, #fb923c 0%, #f97316 100%)',
        'gradient-green':        'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
        'gradient-metal':        'linear-gradient(135deg, #94a3b8 0%, #64748b 100%)',
        'gradient-card':         'linear-gradient(145deg, #1e1e1e 0%, #242424 100%)',
        'gradient-section':      'radial-gradient(ellipse at top, #1e1e1e 0%, #0a0a0a 70%)',
        'noise':                 "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },

      // ─── Spacing & Sizing ────────────────────────────────────────────
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        '88': '22rem',
        '100': '25rem',
        '112': '28rem',
        '128': '32rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },

      // ─── Box Shadows ─────────────────────────────────────────────────
      boxShadow: {
        'glow-orange':    '0 0 20px rgba(249, 115, 22, 0.45), 0 0 60px rgba(249, 115, 22, 0.15)',
        'glow-orange-sm': '0 0 10px rgba(249, 115, 22, 0.35)',
        'glow-green':     '0 0 20px rgba(34, 197, 94, 0.45), 0 0 60px rgba(34, 197, 94, 0.15)',
        'glow-green-sm':  '0 0 10px rgba(34, 197, 94, 0.30)',
        'industrial':     '0 4px 24px rgba(0,0,0,0.7)',
        'industrial-lg':  '0 8px 48px rgba(0,0,0,0.8)',
        'card-hover':     '0 8px 32px rgba(249, 115, 22, 0.2)',
        'inset-metal':    'inset 0 1px 0 rgba(148, 163, 184, 0.1)',
      },

      // ─── Border Radius ───────────────────────────────────────────────
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },

      // ─── Animations ──────────────────────────────────────────────────
      animation: {
        'float':       'float 4s ease-in-out infinite',
        'pulse-slow':  'pulse 3.5s ease-in-out infinite',
        'spin-slow':   'spin 8s linear infinite',
        'slide-up':    'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both',
        'slide-right': 'slideRight 0.6s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-in':     'fadeIn 0.8s ease-out both',
        'scale-in':    'scaleIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) both',
        'shimmer':     'shimmer 2s linear infinite',
        'count-up':    'countUp 1.5s ease-out both',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
        slideUp: {
          '0%':   { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideRight: {
          '0%':   { opacity: '0', transform: 'translateX(-40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%':   { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        countUp: {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },

      // ─── Transitions ─────────────────────────────────────────────────
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'expo':   'cubic-bezier(0.19, 1, 0.22, 1)',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
      },

      // ─── Backdrop Blur ───────────────────────────────────────────────
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
