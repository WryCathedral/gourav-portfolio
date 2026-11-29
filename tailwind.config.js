/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#FBFBFA',
          100: '#F7F8F5',
          200: '#F2F4F0', // Base Sage Linen
          300: '#E4E8E0',
          400: '#D2D8CC',
        },
        forest: {
          800: '#23302C',
          900: '#1A2421', // Forest Slate
          950: '#121A17',
        },
        sienna: {
          500: '#D97706',
          600: '#B45309', // Burnt Sienna
          700: '#92400E',
        },
        moss: {
          500: '#4D7C0F',
          600: '#3F6212', // Moss
          700: '#365314',
        },
      },
      fontFamily: {
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'coder': '3px 3px 0px #1A2421',
        'coder-lg': '5px 5px 0px #1A2421',
        'coder-sienna': '4px 4px 0px #B45309',
        'coder-moss': '4px 4px 0px #3F6212',
      },
    },
  },
  plugins: [],
}
