/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{vue,js,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
  ],
  theme: {
    extend: {
      colors: {
      'ps-bg-dark': '#111111',
      'ps-bg-secondary': '#2C2C2C',
      'ps-text-light': '#E5E7EB',
      'ps-accent-green': '#156960',
      'ps-accent-yellow': '#eda130',
      'ps-text-muted': '#6B6B6B',
    }
    },
  },
  plugins: [],
}
