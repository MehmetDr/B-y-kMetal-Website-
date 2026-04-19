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
        // Light corporate background & surface tones (Slate used as default, keeping primary-blue here)
        'primary-blue': {
          DEFAULT: '#005A9C', // Professional corporate blue
          50:  '#f0f8ff',
          100: '#e0f0fe',
          200: '#bae0fd',
          300: '#7cc5fa',
          400: '#38a5f4',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#005A9C', 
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
        // Accent: Eco Green (recycling, environment)
        'accent-green': {
          DEFAULT: '#8DC63F', // Reiling style vibrant green
          50:  '#f4fbe8',
          100: '#e6f7cc',
          200: '#ccee99',
          300: '#b1e466',
          400: '#96d933',
          500: '#8DC63F',
          600: '#6a9b2b',
          700: '#4a6f1c',
          800: '#2f480f',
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
        'gradient-industrial':   'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 50%, #f8fafc 100%)',
        'gradient-dark':         'linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%)',
        'gradient-hero':         'linear-gradient(to bottom, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.95) 100%)',
        'gradient-blue':         'linear-gradient(135deg, #0ea5e9 0%, #005A9C 100%)',
        'gradient-blue-soft':    'linear-gradient(135deg, #38a5f4 0%, #0ea5e9 100%)',
        'gradient-green':        'linear-gradient(135deg, #8DC63F 0%, #6a9b2b 100%)',
        'gradient-metal':        'linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)',
        'gradient-card':         'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
        'gradient-section':      'radial-gradient(ellipse at top, #ffffff 0%, #f1f5f9 70%)',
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
        'glow-blue':      '0 0 20px rgba(0, 90, 156, 0.45), 0 0 60px rgba(0, 90, 156, 0.15)',
        'glow-blue-sm':   '0 0 10px rgba(0, 90, 156, 0.35)',
        'glow-green':     '0 0 20px rgba(141, 198, 63, 0.45), 0 0 60px rgba(141, 198, 63, 0.15)',
        'glow-green-sm':  '0 0 10px rgba(141, 198, 63, 0.30)',
        'industrial':     '0 4px 24px rgba(0,0,0,0.05)',
        'industrial-lg':  '0 8px 48px rgba(0,0,0,0.08)',
        'card-hover':     '0 8px 32px rgba(0, 90, 156, 0.12)',
        'inset-metal':    'inset 0 1px 0 rgba(255, 255, 255, 0.5)',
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
