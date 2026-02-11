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
        hero: ['clamp(3rem, 6vw, 5rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.25rem, 4.5vw, 3.25rem)', { lineHeight: '1.15', letterSpacing: '-0.015em' }],
        'display-md': ['clamp(1.875rem, 3vw, 2.5rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },
      borderRadius: {
        'maahaar-sm': '14px',
        'maahaar': '22px',
        'maahaar-lg': '26px',
        'maahaar-xl': '32px',
      },
      boxShadow: {
        soft: '0 1px 3px rgba(61, 44, 46, 0.04), 0 6px 20px rgba(123, 47, 54, 0.05)',
        medium: '0 2px 6px rgba(61, 44, 46, 0.04), 0 12px 40px rgba(123, 47, 54, 0.08)',
        elevated: '0 4px 12px rgba(61, 44, 46, 0.04), 0 24px 64px rgba(123, 47, 54, 0.1)',
        glow: '0 0 60px rgba(123, 47, 54, 0.08)',
        'inner-subtle': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.5)',
      },
      backdropBlur: {
        'maahaar': '16px',
      },
    },
  },
  plugins: [],
};

export default config;
