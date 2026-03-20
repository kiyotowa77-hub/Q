/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#003B7E',
        accent: '#0078D4',
      },
    },
  },
  plugins: [],
}
