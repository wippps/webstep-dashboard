/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html", 
        "./app/**/*.{vue,js,ts,jsx,tsx}",
        "./pages/**/*.{vue,js,ts}",
        "./components/**/*.{vue,js,ts}",
        "./layouts/**/*.{vue,js,ts}",
        "./plugins/**/*.{js,ts}"
    ],
    theme: {
        extend: {
        colors: {
            brand: '#2d5a3d'
        }
        },
    },
    plugins: [],
}