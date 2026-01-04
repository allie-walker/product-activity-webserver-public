/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      maxWidth: {
        "135px": "135px",
        "100px": "100px",
      },
    },
  },
  plugins: [require("tailwindcss-font-inter")],
}
