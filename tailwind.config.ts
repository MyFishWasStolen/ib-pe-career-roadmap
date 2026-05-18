import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        purple: {
          50: "#EEEDFE",
          200: "#AFA9EC",
          600: "#534AB7",
          900: "#26215C",
        },
        teal: {
          50: "#E1F5EE",
          200: "#5DCAA5",
          600: "#0F6E56",
          900: "#04342C",
        },
        coral: {
          50: "#FAECE7",
          200: "#F0997B",
          600: "#D85A30",
          900: "#4A1B0C",
        },
      },
    },
  },
  plugins: [],
};

export default config;
