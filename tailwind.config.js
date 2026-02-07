/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                'serif': ['Playfair Display', 'serif'],
                'sans': ['Inter', 'sans-serif'],
                'mono': ['JetBrains Mono', 'monospace'],
            },
            colors: {
                'stone': {
                    950: '#0d0d0d',
                }
            },
            animation: {
                'noise': 'noise 8s steps(10) infinite',
                'fadeIn': 'fadeIn 0.6s forwards',
                'zoomIn': 'zoomIn 0.4s ease-out forwards',
            },
            keyframes: {
                noise: {
                    '0%': { transform: 'translate(0, 0)' },
                    '10%': { transform: 'translate(-5%, -5%)' },
                    '20%': { transform: 'translate(-10%, 5%)' },
                    '30%': { transform: 'translate(5%, -10%)' },
                    '40%': { transform: 'translate(-5%, 15%)' },
                    '50%': { transform: 'translate(-10%, 5%)' },
                    '60%': { transform: 'translate(15%, 0)' },
                    '70%': { transform: 'translate(0, 10%)' },
                    '80%': { transform: 'translate(-15%, 0)' },
                    '90%': { transform: 'translate(10%, 5%)' },
                    '100%': { transform: 'translate(5%, 0)' },
                },
                fadeIn: {
                    from: { opacity: '0' },
                    to: { opacity: '1' },
                },
                zoomIn: {
                    from: { opacity: '0', transform: 'scale(0.95)' },
                    to: { opacity: '1', transform: 'scale(1)' },
                }
            }
        },
    },
    plugins: [],
}
