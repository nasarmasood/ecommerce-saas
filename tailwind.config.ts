import type { Config } from "tailwindcss";
import { theme } from "./src/lib/theme";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: theme.colors.primary.DEFAULT,
          light: theme.colors.primary.light,
          dark: theme.colors.primary.dark,
        },
        accent: {
          DEFAULT: theme.colors.accent.DEFAULT,
          purple: theme.colors.accent.purple,
          blue: theme.colors.accent.blue,
        },
        background: theme.colors.background,
        foreground: theme.colors.text.DEFAULT,
        muted: {
          DEFAULT: theme.colors.background.muted,
          foreground: theme.colors.text.muted,
        },
        border: theme.colors.border,
        status: theme.colors.status,
      },
      fontFamily: theme.fontFamily,
      spacing: theme.spacing,
      borderRadius: theme.borderRadius,
      boxShadow: theme.shadows,
      transitionDuration: {
        fast: '150ms',
        medium: '250ms',
        slow: '350ms',
      },
      backgroundImage: {
        'gradient-hero': `linear-gradient(to bottom, ${theme.colors.primary.gradient.start}, ${theme.colors.primary.gradient.end})`,
      },
    },
  },
  plugins: [],
};

export default config;
