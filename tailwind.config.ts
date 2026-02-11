import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#E8DCD4',
        surface: '#F8F4EF',
        surfaceElevated: '#FFFFFF',
        primary: {
          DEFAULT: '#7B2F36',
          hover: '#6B272E',
          muted: '#A34A51',
          subtle: '#C4A4A8',
        },
        text: {
          primary: '#3D2C2E',
          secondary: '#5C4A4C',
          muted: '#8B7A7C',
          onPrimary: '#F8F4EF',
        },
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        hero: ['clamp(2.75rem, 5vw, 4.5rem)', { lineHeight: '1.1' }],
        'display-lg': ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.2' }],
        'display-md': ['clamp(1.75rem, 3vw, 2.25rem)', { lineHeight: '1.25' }],
      },
      borderRadius: {
        'maahaar-sm': '12px',
        'maahaar': '20px',
        'maahaar-lg': '24px',
        'maahaar-xl': '28px',
      },
      boxShadow: {
        soft: '0 2px 8px rgba(123, 47, 54, 0.06), 0 4px 16px rgba(123, 47, 54, 0.04)',
        medium: '0 4px 12px rgba(123, 47, 54, 0.08), 0 8px 24px rgba(123, 47, 54, 0.06)',
        elevated: '0 8px 24px rgba(123, 47, 54, 0.1), 0 16px 48px rgba(123, 47, 54, 0.06)',
        glow: '0 0 40px rgba(123, 47, 54, 0.12)',
      },
      backdropBlur: {
        'maahaar': '12px',
      },
    },
  },
  plugins: [],
};

export default config;
