/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",
        surface: "var(--surface)",
        ink: "var(--ink)",
        "ink-soft": "var(--ink-soft)",
        "ink-muted": "var(--ink-muted)",
        
        brand: {
          blue: "#0052CC",
          light: "#E6EFFC",
          yellow: "#FFAB00",
          green: "#00875A",
          teal: "#00B8D9"
        },
        line: "var(--line)",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Fraunces', 'serif'],
        mono: ['SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      transitionTimingFunction: {
        'bounce-out': 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        'quart': 'cubic-bezier(0.25, 1, 0.5, 1)',
      },
      boxShadow: {
        'card': '0 1px 1px rgba(9, 30, 66, 0.25), 0 0 1px rgba(9, 30, 66, 0.31)',
        'card-hover': '0 8px 16px -4px rgba(9, 30, 66, 0.25), 0 0 1px rgba(9, 30, 66, 0.31)',
        'elevated': '0 20px 32px -8px rgba(9, 30, 66, 0.25)',
      }
    },
  },
  plugins: [],
}
