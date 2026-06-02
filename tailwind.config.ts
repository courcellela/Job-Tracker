import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                'industrial-dark': 'var(--bg-primary)',
                'industrial-darker': 'var(--bg-secondary)',
                'glow-blue': 'var(--glow-blue)',
                'glow-amber': 'var(--glow-amber)',
                'glow-cyan': 'var(--glow-cyan)',
                'accent-gold': 'var(--accent-gold)',
                'primary': 'var(--text-primary)',
                'secondary': 'var(--text-secondary)',
            },
            fontFamily: {
                sans: ['var(--font-inter)', 'sans-serif'],
                display: ['var(--font-orbitron)', 'sans-serif'],
            },
            backdropBlur: {
                'xs': '2px',
            },
            animation: {
                'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
                'grid-flow': 'grid-flow 20s linear infinite',
            },
            keyframes: {
                'glow-pulse': {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.5' },
                },
                'grid-flow': {
                    '0%': { transform: 'translateY(0)' },
                    '100%': { transform: 'translateY(50px)' },
                },
            },
        },
    },
    plugins: [],
};

export default config;
