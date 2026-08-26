/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ["Inter", "Segoe UI", "system-ui", "sans-serif"],
        grotesk: ["Space Grotesk", "Segoe UI", "system-ui", "sans-serif"],
      },
      // Type scale — bound to the --text-* custom properties in styles/globals.css
      // so the scale has exactly one definition. Prefer these over raw text-xs/sm/base.
      fontSize: {
        meta: ["var(--text-meta)", { lineHeight: "1.45" }],
        label: ["var(--text-label)", { lineHeight: "1.45" }],
        body: ["var(--text-body)", { lineHeight: "1.65" }],
        title: ["var(--text-title)", { lineHeight: "1.4" }],
        display: ["var(--text-display)", { lineHeight: "1.2" }],
      },
      colors: {
        "os-accent": "#0078d4",
        "os-accent-hover": "#106ebe",
        "os-dark": "#0a0a14",
        "os-title": "#161625",
        "os-window": "#f3f3f3",
      },
      boxShadow: {
        window: "0 20px 60px rgba(0,0,0,0.6), 0 4px 16px rgba(0,0,0,0.4)",
        taskbar: "0 -2px 20px rgba(0,0,0,0.5)",
      },
    },
  },
  plugins: [],
};
