/**
 * Maahaar Design System
 * Extracted from pixel-precision reference: warm, premium, trust-heavy food aesthetic
 * Earthy beige + terracotta palette • Series A consumer startup feel
 */

export const tokens = {
  colors: {
    canvas: '#E8DCD4',
    surface: '#F8F4EF',
    surfaceElevated: '#FFFFFF',
    primary: '#7B2F36',
    primaryHover: '#6B272E',
    primaryMuted: '#A34A51',
    primarySubtle: '#C4A4A8',
    textPrimary: '#3D2C2E',
    textSecondary: '#5C4A4C',
    textMuted: '#8B7A7C',
    textOnPrimary: '#F8F4EF',
    success: '#4A7C59',
    warning: '#B8860B',
    error: '#A34A51',
    border: 'rgba(123, 47, 54, 0.15)',
  },
  fonts: {
    heading: '"Playfair Display", Georgia, serif',
    body: '"DM Sans", "Inter", system-ui, sans-serif',
  },
  fontScale: {
    hero: 'clamp(2.75rem, 5vw, 4.5rem)',
    h1: 'clamp(2rem, 4vw, 3rem)',
    h2: 'clamp(1.75rem, 3vw, 2.25rem)',
    body: '1rem',
    bodySm: '0.875rem',
  },
  borderRadius: { sm: '12px', md: '20px', lg: '24px', xl: '28px' },
  shadows: {
    soft: '0 2px 8px rgba(123, 47, 54, 0.06), 0 4px 16px rgba(123, 47, 54, 0.04)',
    medium: '0 4px 12px rgba(123, 47, 54, 0.08), 0 8px 24px rgba(123, 47, 54, 0.06)',
    elevated: '0 8px 24px rgba(123, 47, 54, 0.1), 0 16px 48px rgba(123, 47, 54, 0.06)',
  },
} as const;
