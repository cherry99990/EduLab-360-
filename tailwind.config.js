/** @type {import('tailwindcss').Config} */
export default {
  prefix: "tw-",
  corePlugins: {
    preflight: false,
  },
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        bgdark: "#0a0e1a",
        panel: "#11162a",
        accent1: "#6366f1",
        accent2: "#a855f7",
      },
      boxShadow: {
        glow: "0 0 25px rgba(99,102,241,0.5)",
      },
    },
  },
  plugins: [],
}
