/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        // Derived from moon-walk.jpg — deep navy tunnel palette
        navy: {
          950: '#060d16',
          900: '#0a1220',
          850: '#0e1828',
          800: '#111e2d',
          750: '#152435',
          700: '#1a2b3d',
          600: '#243347',
          500: '#2e4059',
          400: '#3d5470',
          300: '#4f6b88',
        },
        steel: {
          600: '#4a6a8a',
          500: '#5c7fa0',
          400: '#7096b5',
          300: '#8aacc8',
          200: '#a8c4d8',
          100: '#c5d9e8',
          50:  '#deeaf4',
        },
        portal: {
          bright: '#e8f2f8',
          glow:   '#cfe3ef',
          mid:    '#a8c4d8',
          dim:    '#7096b5',
        },
      },
      backgroundImage: {
        'hero-bg': "url('/moon-walk.jpg')",
        'glass-gradient': 'linear-gradient(135deg, rgba(26,43,61,0.6) 0%, rgba(10,18,32,0.8) 100%)',
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(168,196,216,0.1)',
        'glass-hover': '0 16px 48px rgba(0,0,0,0.5), inset 0 1px 0 rgba(168,196,216,0.2)',
        'glow-sm': '0 0 12px rgba(112,150,181,0.3)',
        'glow-md': '0 0 24px rgba(112,150,181,0.4)',
        'glow-lg': '0 0 48px rgba(112,150,181,0.3)',
        'glow-portal': '0 0 60px rgba(207,227,239,0.15)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delay': 'float 6s ease-in-out 2s infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(112,150,181,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(168,196,216,0.5)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      backdropBlur: {
        xs: '4px',
      },
    },
  },
  plugins: [],
};
