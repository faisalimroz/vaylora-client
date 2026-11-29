import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: '#FAF7F2',
        cream: '#F2ECE1',
        stone: '#F2ECE1',
        line: '#E6DFD3',
        ink: {
          900: '#1C1917',
          800: '#292524',
          600: '#57534E',
          500: '#78716C',
          300: '#A8A29E',
        },
        gold: {
          600: '#9C7736',
          500: '#B68D40',
          400: '#C5A059',
          300: '#D8BC7D',
        },
        success: '#2E7D5B',
      },
      borderRadius: {
        sm: '8px',
        md: '12px',
        lg: '20px',
        xl: '32px',
        full: '999px',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'sans-serif'],
        serif: ['var(--font-cormorant)', 'Cormorant Garamond', 'serif'],
      },
      letterSpacing: {
        overline: '0.18em',
      },
      boxShadow: {
        luxury: '0 8px 30px rgba(11, 11, 12, 0.06)',
        dropdown: '0 12px 40px rgba(11, 11, 12, 0.1)',
        card: '0 2px 10px rgba(11, 11, 12, 0.04)',
      }
    },
  },
  plugins: [],
};

export default config;
