/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#5D3A82',
        background: '#FFFFFF',
        iconBg: {
          purple: '#F3E8FF',
          green: '#DCFCE7',
          blue: '#DBEAFE',
          yellow: '#FEF3C7'
        },
        iconColor: {
          purple: '#9333EA',
          green: '#16A34A',
          blue: '#2563EB',
          yellow: '#D97706'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], 
      }
    },
  },
  plugins: [],
}