/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./index.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Brand
        "brand-gold": "#f59e0b",

        // Base dark surfaces (used for a consistent glass/dark UI)
        "brand-bg": "#050505",
        "brand-panel": "#111111",
        "brand-panel-2": "#0a0a0a",

        // Text
        "brand-text": "#e5e7eb",
      },
      fontFamily: {
        // NativeWind/RN-friendly fallbacks
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "Liberation Mono", "Courier New", "monospace"],
      },
    },
  },
  plugins: [],
};
