export const content = [
  "./pages/**/*.{js,ts,jsx,tsx}",
  "./components/**/*.{js,ts,jsx,tsx}",
];

export const theme = {
  extend: {
    maxWidth: {
      "135px": "135px",
      "100px": "100px",
    },
  },
};
export const plugins = [require("tailwindcss-font-inter")];
