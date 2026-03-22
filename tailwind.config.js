/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        digiBlue: '#0056b3',
        digiTeal: '#00bcd4',
      },
      backgroundImage: {
        'hero-gradient': "linear-gradient(135deg, #001f3f 0%, #0056b3 50%, #00bcd4 100%)",
      }
    },
  },
  plugins: [],
}