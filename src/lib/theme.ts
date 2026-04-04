/**
 * Shopify Clone Theme Configuration
 * Extracted from design inspiration
 */

export const theme = {
  colors: {
    // Primary gradient colors (from hero section)
    primary: {
      DEFAULT: '#5AC8B8',
      light: '#7DDDD0',
      dark: '#4AA89A',
      gradient: {
        start: '#5AC8B8',
        end: '#FFFFFF',
      }
    },

    // Accent colors (Shopify purple/brand)
    accent: {
      DEFAULT: '#96BF48', // Shopify green
      purple: '#7856FF',  // Shopify purple
      blue: '#0080FF',
    },

    // Background colors
    background: {
      DEFAULT: '#FFFFFF',
      muted: '#F6F6F7',
      card: '#FFFFFF',
      dark: '#1A1A1A',
    },

    // Text colors
    text: {
      DEFAULT: '#1A1A1A',
      muted: '#6B7177',
      light: '#FFFFFF',
      placeholder: '#A1A7AE',
    },

    // Border colors
    border: {
      DEFAULT: '#E3E3E3',
      light: '#F0F0F0',
      dark: '#1A1A1A',
    },

    // Button colors
    button: {
      primary: {
        bg: '#1A1A1A',
        text: '#FFFFFF',
        hover: '#333333',
      },
      secondary: {
        bg: 'transparent',
        text: '#1A1A1A',
        border: '#1A1A1A',
        hover: '#F6F6F7',
      },
      accent: {
        bg: '#7856FF',
        text: '#FFFFFF',
        hover: '#6344E0',
      }
    },

    // Status colors
    status: {
      success: '#96BF48',
      error: '#D72C0D',
      warning: '#FFC453',
      info: '#0080FF',
    }
  },

  // Typography
  fontFamily: {
    sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
    heading: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
  },

  // Spacing scale
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
    '3xl': '4rem',
    '4xl': '6rem',
  },

  // Border radius
  borderRadius: {
    sm: '0.25rem',
    md: '0.5rem',
    lg: '1rem',
    xl: '1.5rem',
    full: '9999px',
  },

  // Shadows
  shadows: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
    card: '0 4px 20px rgba(0, 0, 0, 0.08)',
  },

  // Transitions
  transitions: {
    fast: '150ms ease-in-out',
    medium: '250ms ease-in-out',
    slow: '350ms ease-in-out',
  }
} as const;

export type Theme = typeof theme;
