/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0B2341',
          navy: '#10375C',
          blue: '#16528E',
          primary: '#128C56',
          green: '#15803D',
          lightgreen: '#22C55E',
          accent: '#F59E0B',
          gold: '#FBBF24',
          bg: '#F8FAFC',
          card: '#FFFFFF',
          border: '#E2E8F0',
          muted: '#64748B',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        urdu: ['"Noto Nastaliq Urdu"', '"Noto Sans Arabic"', 'Arial', 'sans-serif'],
        urduHead: ['"Noto Sans Arabic"', '"Noto Nastaliq Urdu"', 'Arial', 'sans-serif']
      }
    },
  },
  plugins: [],
}
