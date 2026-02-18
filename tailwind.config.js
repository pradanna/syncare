/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Kita tambahkan warna merah Bigger Adv kamu sebagai branding
        "syncare-red": "#dc2626",
        "syncare-dark": "#2f2f30",
      },
    },
  },
  plugins: [],
};
