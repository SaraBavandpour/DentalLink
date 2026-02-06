/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./**/*.html",
        "./js/**/*.js"
    ],
    theme: {
        extend: {
            boxShadow: {
                card: "0 8px 20px rgba(2,6,23,.06)",
            },
            fontFamily: {
                sans: ["Vazirmatn", "ui-sans-serif", "system-ui"]
            }
        }
    },
    plugins: [],
}