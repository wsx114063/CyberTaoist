/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cyber-void': '#050505',
        'tao-gold': '#f5d90a',      // 符紙黃
        'cinnabar': '#ff3333',      // 硃砂紅
        'ghost-green': '#2a4f4f',   // 幽冥綠
        'dark-wood': '#1a1a1a',     // 黑木
      },
      fontFamily: {
        'serif': ['"Noto Serif TC"', '"Songti TC"', 'serif'], // 模擬宋體/明體
        'mono': ['"Courier New"', 'monospace'],
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'spin-reverse-slow': 'spin-reverse 30s linear infinite',
        'flicker': 'flicker 0.1s infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        'spin-reverse': {
          'from': { transform: 'rotate(360deg)' },
          'to': { transform: 'rotate(0deg)' },
        },
        'flicker': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}