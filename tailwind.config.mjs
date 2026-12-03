import defaultTheme from 'tailwindcss/defaultTheme';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Nunito', ...defaultTheme.fontFamily.sans],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      colors: {
        naples_yellow: { DEFAULT: '#ffe45e', 400: '#ffd816', 500: '#ffe45e' },
        lavender_pink: { DEFAULT: '#f7accf', 400: '#ef5fa2', 500: '#f7accf' },
        alice_blue: { DEFAULT: '#e8f0ff', 300: '#2470ff', 400: '#85afff', 500: '#e8f0ff' },
        medium_slate_blue: {
          DEFAULT: '#6874e8', 200: '#121b75', 400: '#2e3fe0', 500: '#6874e8', 600: '#8691ed',
        },
        russian_violet: {
          DEFAULT: '#392759', 300: '#221735', 400: '#2e1f47', 500: '#392759', 800: '#ab95d0',
        },
        dark: { DEFAULT: '#171023' },
      },
    },
  },
  plugins: [],
};
