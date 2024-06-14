/** @format */

// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Open Sans"'], //, "sans-serif"],
      },
      fontWeight: {
        extrabold: 800,
      },
      fontSize: {
        "25px": "25px",
      },
    },
  },
  plugins: [],
};
