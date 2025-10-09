/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        openSans: ["Open Sans", "serif"],
      },
      colors: {
        primary: "#424242",
        secondary: "#0061BF",
        dark: "#6E6E6E",
        light: "#C5E7FF",
      },
    },
  },
  plugins: [],
};
