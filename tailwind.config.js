/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: { extend: { colors: { "lime-brand": "#DBFF00" }, fontFamily: { sans: ["Outfit", "system-ui", "sans-serif"] } } },
};
