/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./**/*.{html,js}",
    "./*.{html,js}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f4ff',
          100: '#e0e9ff',
          200: '#c7d4fe',
          300: '#a5b8fc',
          400: '#8194f9',
          500: '#4a6cf7',
          600: '#3a5ce5',
          700: '#2a4cd4',
          800: '#1a3cb4',
          900: '#0a2c94',
        },
        dark: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e2144',
          900: '#0f172a',
        },
        gradient: {
          start: '#4a6cf7',
          middle: '#3a5ce5',
          end: '#2a4cd4',
        }
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'raleway': ['Raleway', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'slide-up': 'slide-up 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'slide-left': 'slide-left 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'slide-right': 'slide-right 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'scale-in': 'scale-in 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'gradient-shift': 'gradient-shift 15s ease infinite',
        'shimmer': 'shimmer 2s infinite',
        'typewriter': 'typewriter 3s steps(40, end) forwards, blink-caret 0.75s step-end infinite',
        'morph': 'morph 8s ease-in-out infinite',
        'orbit': 'orbit 20s linear infinite',
        'particle-flow': 'particle-flow 4s linear infinite',
        'bounce-slow': 'bounce 2s infinite',
        'spin-slow': 'spin 8s linear infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'fade-in-down': 'fadeInDown 0.8s ease-out forwards',
        'fade-in-left': 'fadeInLeft 0.8s ease-out forwards',
        'fade-in-right': 'fadeInRight 0.8s ease-out forwards',
        'count-up': 'count-up 1s ease-out forwards',
        'loading-bar': 'loading-bar 2s ease-in-out infinite',
        'ripple': 'ripple 1s ease-out',
        'float-particle': 'float-particle 20s infinite linear',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        fadeInRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      transitionDuration: {
        '2000': '2000ms',
        '3000': '3000ms',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(74, 108, 247, 0.5)',
        'glow-lg': '0 0 40px rgba(74, 108, 247, 0.7)',
        'inner-glow': 'inset 0 0 20px rgba(74, 108, 247, 0.3)',
      },
      backdropBlur: {
        'xs': '2px',
      },
    },
  },
  plugins: [],
}