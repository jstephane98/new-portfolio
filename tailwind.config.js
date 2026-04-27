/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        bg: {
          base: '#08080d',
          surface: '#0f0f17',
          elevated: '#16161f',
        },
        ink: {
          DEFAULT: '#f4f4f5',
          muted: '#a1a1aa',
          dim: '#71717a',
          fade: '#52525b',
        },
        brand: {
          violet: '#a855f7',
          'violet-glow': '#c084fc',
          cyan: '#22d3ee',
          'cyan-glow': '#67e8f9',
          amber: '#fbbf24',
        },
      },
      backgroundImage: {
        'grid-fade': 'radial-gradient(circle at center, rgba(168,85,247,0.15), transparent 70%)',
        'mesh': 'radial-gradient(at 20% 20%, rgba(168,85,247,0.25) 0px, transparent 50%), radial-gradient(at 80% 30%, rgba(34,211,238,0.2) 0px, transparent 50%), radial-gradient(at 50% 90%, rgba(251,191,36,0.12) 0px, transparent 50%)',
      },
      animation: {
        'shimmer': 'shimmer 3s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2.5s ease-in-out infinite',
        'gradient-x': 'gradient-x 8s ease infinite',
        'orbit': 'orbit 20s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'pulse-glow': {
          '0%,100%': { opacity: '0.6', filter: 'blur(20px)' },
          '50%': { opacity: '1', filter: 'blur(30px)' },
        },
        'gradient-x': {
          '0%,100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg) translateX(60px) rotate(0deg)' },
          '100%': { transform: 'rotate(360deg) translateX(60px) rotate(-360deg)' },
        },
      },
      boxShadow: {
        'glow-violet': '0 0 40px -8px rgba(168,85,247,0.5)',
        'glow-cyan': '0 0 40px -8px rgba(34,211,238,0.5)',
        'inner-glow': 'inset 0 0 20px rgba(168,85,247,0.15)',
      },
    },
  },
  plugins: [],
}
