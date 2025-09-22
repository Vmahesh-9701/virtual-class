/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}", 
    "./screens/**/*.{js,jsx,ts,tsx}", 
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FF9800",
        secondary: "#F57C00",
        background: "#FFFFFF",
        text: "#212121",
        success: "#4CAF50",
        card: "#FFE0B2",
      },
    },
  },
  plugins: [],
};
