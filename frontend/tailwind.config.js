/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        army: {
          dark: '#030708',
          darker: '#020405',
          card: '#081013',
          panel: '#0B1619',
          panelLight: '#112226',
          border: '#183438',
          borderBright: '#265459',
          green: '#064E3B',
          brightGreen: '#10B981',
          neonGreen: '#00F5A0',
          cyan: '#06B6D4',
          neonCyan: '#00D2FF',
          purple: '#8B5CF6',
          neonPurple: '#A855F7',
          gold: '#F59E0B',
          goldLight: '#FDE68A',
          amber: '#D97706',
          brightRed: '#F87171',
          threatRed: '#EF4444',
          danger: '#DC2626'
        }
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
        mono: ['Share Tech Mono', 'JetBrains Mono', 'Courier New', 'monospace'],
        display: ['Outfit', 'Inter', 'sans-serif']
      },
      animation: {
        'spin-slow': 'spin 12s linear infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'radar-sweep': 'radarSweep 4s linear infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite alternate',
      },
      keyframes: {
        radarSweep: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' }
        },
        glowPulse: {
          '0%': { opacity: '0.4' },
          '100%': { opacity: '1' }
        }
      }
    },
  },
  plugins: [],
}
