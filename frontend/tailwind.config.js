/** @format */

// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins"],
        comicsans: ["Comic Neue"],
      },
      colors: {
        bwdblue: "#0D2A4F",
        bwblue: "#0082AA",
        bwpblue: "#E9F3F7",
        bworange: "#FFCDAA",
      },
    },
  },
  plugins: [],
};
