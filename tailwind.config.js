/** @type {import('tailwindcss').Config} */
//eslint-disable-next-line
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  safelist: [
    "swiper-pagination",
    "swiper-pagination-bullet",
    "swiper-pagination-bullet-active",
  ],
  theme: {
    fontFamily: {
      sans: "Roboto Mono, monoscape",
    },
    extend: {
      colors: {
        lightBlue: "#0E1680",
        darkBlue: "#02053d",
      },
    },
  },
  plugins: [],
};
