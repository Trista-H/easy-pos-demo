/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 在這裡定義妳的品牌色
        'brand-cyan': '#3BC2D9',
        'brand-dark': '#1A1A1A',
        'brand-yellow' : '#FFEB00',
      },
    },
  },
  plugins: [],
}