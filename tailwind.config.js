/** @type {import('tailwindcss').Config} */

// Design system, locked.
// Theme      : dark only (color-scheme: dark). Print styles handle the CV.
// Accent     : ONE accent (ember). No second accent, no gradients, no glows.
// Radius rule: chips 4px (rounded) / buttons + inputs 8px (rounded-lg) / cards + panels 12px (rounded-xl).
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Geist Variable"', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono Variable"', 'ui-monospace', 'monospace'],
      },
      colors: {
        // Warm near-black. Never pure #000.
        bg: {
          base: '#0b0a09',
          surface: '#131110',
          elevated: '#1c1917',
        },
        ink: {
          DEFAULT: '#f5f3f1',
          muted: '#a8a29e', // 7.4:1 on bg-surface
          dim: '#8a827c', //  4.7:1 on bg-surface, so small text and placeholders still clear AA
          fade: '#57534e', // separators and markers only, never text
        },
        // Single accent: ember. 5.4:1 against bg-base, so it passes AA both as
        // text on the page and as a button fill carrying bg-base text.
        accent: {
          DEFAULT: '#e05d30',
          hover: '#ea6f45',
        },
      },
    },
  },
  plugins: [],
}
