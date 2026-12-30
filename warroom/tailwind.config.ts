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
                'space-bg': '#0a0e1a',
                'glass-bg': 'rgba(15, 23, 42, 0.6)',
                'neon-cyan': '#00ffff',
                'neon-magenta': '#ff00ff',
                'neon-yellow': '#ffff00',
                'blood-red': '#ff0033',
                'teal-success': '#00ffaa',
                'rage-orange': '#ff6600',
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'spin-slow': 'spin 20s linear infinite',
            },
        },
    },
    plugins: [],
};

export default config;
