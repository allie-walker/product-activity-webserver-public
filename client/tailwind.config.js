module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      maxWidth: {
        "135px" : "135px",
        "100px" : "100px"
      }
    },
  },
  plugins: [
    require("tailwindcss-font-inter"),
    require("tailwind-scrollbar-hide"),
  ],
};
