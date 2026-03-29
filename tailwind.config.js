/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#00f0ff',     // Neon Cyan
        'secondary': '#7000ff',   // Deep Purple
        'accent': '#ff003c',      // Cyberpunk Red/Pink
        'dark-bg': '#050510',     // Deepest blue-black
        'panel': '#0d0d1a',       // Slightly lighter dark for panels
        'neon-green': '#00ff66',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'display': ['Michroma', 'sans-serif'],
      },
      boxShadow: {
        'neon': '0 0 10px rgba(0, 240, 255, 0.4), 0 0 20px rgba(0, 240, 255, 0.2)',
        'neon-hover': '0 0 15px rgba(0, 240, 255, 0.6), 0 0 30px rgba(0, 240, 255, 0.4)',
        'neon-red': '0 0 10px rgba(255, 0, 60, 0.4)',
      }
    },
  },
  plugins: [],
}
