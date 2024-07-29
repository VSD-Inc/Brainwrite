/** @format */

// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./node_modules/flowbite/**/*.js"],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins"],
        comicsans: ["Comic Neue"],
      },

      fontSize: {
        lgheader: ["36px", "48px"],
        xlheader: ["48px", "64px"],
      },

      colors: {
        bwdblue: "#0D2A4F",
        bwblue: "#0082AA",
        bwpblue: "#91C4D7",
        bwxpblue: "#E9F3F7",
        bworange: "#FFCDAA",
        bwdorange: "#FFB683",
        bwgray: "#8694A7",
        bwpgray: "#C2CAD3",
        bwxpgray: "#E1E4E9",
        bwdgray: "#808080",
        bwgreen: "#CBE7D5",
        bwdgreen: "#80AF90",
        bwpink: "#F2C3D7",
        bwdpink: "#C891A8",
        newblue: "#C4E0F1",
        newdblue: "#83ACC5",
      },

      dropShadow: {
        custom: "0 4px 2px rgba(20, 20, 20, 0.15)",
        customup: "0 -4px 1px rgba(20, 20, 20, 0.15)",
      },

      screens: {
        "zoomed-in": { "min-resolution": "1.5dppx" },

        sm: "414px",
        // => @media (min-width: 640px) { ... }

        md: "650px",
        // => @media (min-width: 768px) { ... }

        lg: "910px",
        // => @media (min-width: 1024px) { ... }

        xl: "1080px",
        // => @media (min-width: 1280px) { ... }
      },
    },
  },
  plugins: [require("flowbite/plugin")],
};
