// Permet d'utiliser l'opacité (ex : text-foreground/70) avec les variables CSS
const themeColor = (name) =>
    `color-mix(in srgb, var(${name}) calc(<alpha-value> * 100%), transparent)`;

/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                background: themeColor("--background"),
                foreground: themeColor("--foreground"),
                brand: {
                    DEFAULT: "#ff7800",
                    hover: "#ffaa00",
                },
                accent: {
                    blue: themeColor("--accent-blue"),
                    light: themeColor("--accent-light"),
                },
                card: {
                    bg: themeColor("--card-bg"),
                    border: themeColor("--card-border"),
                    shadow: themeColor("--card-shadow"),
                },
                surface: {
                    accent: themeColor("--surface-accent"),
                }
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic":
                    "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
            },
        },
    },
    plugins: [],
};
