/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#1B2436',
          light: '#2A3650',
          soft: '#3D4A68',
        },
        paper: {
          DEFAULT: '#F6F1E6',
          card: '#EFE7D3',
          line: '#DDD2B4',
        },
        brass: {
          DEFAULT: '#A9782F',
          light: '#C79A4B',
          dark: '#7E5A22',
        },
        ledger: {
          green: '#2F5D42',
          greenLight: '#3E7A57',
        },
        rust: {
          DEFAULT: '#A13D2D',
          light: '#C0503C',
        },
        slate: {
          muted: '#5C6478',
        },
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'ui-serif', 'Georgia', 'serif'],
        body: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--font-plex-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      backgroundImage: {
        'ledger-rules': 'repeating-linear-gradient(to bottom, transparent, transparent 35px, rgba(27,36,54,0.06) 36px)',
        'paper-fiber': 'radial-gradient(circle at 1px 1px, rgba(27,36,54,0.035) 1px, transparent 0)',
      },
      backgroundSize: {
        'fiber-sm': '18px 18px',
      },
      boxShadow: {
        stamp: '0 2px 0 rgba(27,36,54,0.15)',
        card: '0 1px 2px rgba(27,36,54,0.06), 0 8px 24px -12px rgba(27,36,54,0.18)',
      },
      borderRadius: {
        sm2: '6px',
      },
      keyframes: {
        stampIn: {
          '0%': { transform: 'scale(1.6) rotate(-8deg)', opacity: '0' },
          '60%': { transform: 'scale(0.96) rotate(-8deg)', opacity: '1' },
          '100%': { transform: 'scale(1) rotate(-6deg)', opacity: '1' },
        },
        riseIn: {
          '0%': { transform: 'translateY(6px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        stampIn: 'stampIn 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both',
        riseIn: 'riseIn 0.4s ease-out both',
      },
    },
  },
  plugins: [],
};
