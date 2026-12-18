/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: 'class',
    content: [
        './index.html',
        './src/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                'sky-deep': '#08233E',
                'sky-blue': '#2F8FE0',
                'sky-light': '#7CC4F5',
                'cloud-white': '#F5F9FC',
                'cloud-muted': '#C9DCEB',
            },
            fontFamily: {
                sans: ['Switzer', 'Inter', 'system-ui', 'sans-serif'],
                serif: ['Playfair Display', 'Georgia', 'serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            animation: {
                marquee: 'marquee 32s linear infinite',
            },
            keyframes: {
                marquee: {
                    '0%': { transform: 'translateX(0%)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
            },
        },
    },
    plugins: [],
}
