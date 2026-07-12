/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F6F9F7",
        ink: "#12312E",
        teal: {
          50: "#EAF4F2",
          100: "#CFE6E1",
          300: "#5CA79C",
          500: "#1D8A82",
          700: "#12615C",
          900: "#0B3D3A",
        },
        marigold: {
          100: "#FCE7CF",
          300: "#F7B96B",
          500: "#F2994A",
          700: "#C9701F",
        },
        clay: {
          500: "#C65D42",
        },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      borderRadius: {
        card: "14px",
      },
    },
  },
  plugins: [],
};
