/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class", // Enables dark mode using 'class'
  theme: {
    extend: {
      colors: {
        primary: "#9832EC", // Electric Purple
        secondary: "#00AEEF", // Neon Blue
        accent: "#FF3CAC", // Electric Pink
        cyanGlow: "#33F0FF",
        magenta: "#D60D89",
        light: "#F8F9FA",
        dark: "#A1B26",
        background: {
          light: "#F8F9FA", // Soft White
          dark: "#1A1B26", // Dark Gray-Blue
        },
        text: {
          light: "#1A1B26", // Dark text for light mode
          dark: "#F8F9FA", // White text for dark mode
        },
        gray: {
          cool: "#A0A4B8", // Cool Gray
        },
      },
    },
  },
  plugins: [],
};
