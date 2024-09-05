/** @format */

// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./node_modules/flowbite/**/*.js"],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        comicsans: ["Comic Neue"],
        poppins4: ["'source-serif-pro', serif"],
      },

      fontSize: {
        lgheader: ["36px", "48px"],
        xlheader: ["48px", "64px"],
      },

      fontWeight: {
        'ultrabold': 1000,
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

        orange50: "#FFF9F5",
        orange100: "#FFF3EB",
        orange200: "#F7D1B7",
        orange300: "#F0B186",
        orange400: "#E89258",
        orange500: "#E0752D",
        orange600: "#AD551A",
        orange700: "#7A380C",
        orange800: "#471F04",
        orange900: "#140800",
        graybrown100: "#FFFFFF",
        graybrown150: "#F2F2F2",
        graybrown200: "#E3E0DE",
        graybrown300: "#C7C2BF",
        graybrown400: "#ABA5A1",
        graybrown500: "#908984",
        graybrown600: "#705B4D",
        graybrown700: "#523726",
        graybrown800: "#331C0C",
        graybrown900: "#140800",
        profile: "#F6F4F3",
        green100: "#EBFFF8",
        green200: "#B7F7E2",
        green300: "#86F0CD",
        green400: "#58E8B8",
        green500: "#2DE0A4",
        green600: "#1AAD7C",
        green700: "#0C7A56",
        green800: "#044731",
        green900: "#00140E",
        purple100: "#F8EBFF",
        purple200: "#E2B7F7",
        purple300: "#CD86F0",
        purple400: "#B858E8",
        purple500: "#A42DE0",
        purple600: "#7C1AAD",
        purple700: "#560C7A",
        purple800: "#310447",
        purple900: "#0E0014",
        blue100: "#EBF5FF",
        blue200: "#B7D7F7",
        blue300: "#86BBF0",
        blue400: "#58A0E8",
        blue500: "#2D86E0",
        blue600: "#1A64AD",
        blue700: "#0C437A",
        blue800: "#042547",
        blue900: "#000A14",
      },

      dropShadow: {
        custom: "0 4px 2px rgba(20, 20, 20, 0.08)",
        customup: "0 -4px 1px rgba(20, 20, 20, 0.08)",
        custom2: "0 2px 1px rgba(20, 20, 20, 0.08)",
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
  plugins: [require("flowbite/plugin"), require('tailwind-scrollbar')({ nocompatible: true })],
};
