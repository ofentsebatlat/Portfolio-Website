import path from 'path';
import type { Config } from 'tailwindcss';

const toGlob = (pattern: string) => path.join(__dirname, pattern).replace(/\\/g, '/');

const config: Config = {
  content: [
    toGlob('app/**/*.{js,ts,jsx,tsx,mdx}'),
    toGlob('components/**/*.{js,ts,jsx,tsx,mdx}'),
    toGlob('data/**/*.{js,ts,jsx,tsx,mdx}'),
  ],
  theme: {
    extend: {
      colors: {
        // Exact design tokens extracted from gobisiva21.framer.website
        canvas: '#FFFFFF',
        surface: {
          DEFAULT: '#F4F4F4',
          chrome: '#F2F2F2',
          pill: '#EDEDED',
          tint: '#F6FBFF',
          wash: '#F0F8FF',
          muted: '#E8E8E8',
        },
        ink: {
          DEFAULT: '#000000',
          deep: '#111111',
          dark: '#141414',
          secondary: '#454545',
          body: '#4D4D4D',
          muted: '#6B6B6B',
          subtle: '#757575',
        },
        hairline: {
          DEFAULT: '#C7C7C7',
          light: '#E4E4E4',
          soft: '#D8DFE5',
          dark: '#222222',
        },
        accent: {
          sky: '#00B4FE',
          cyan: '#21C4FF',
          violet: '#774BE5',
          lavender: '#ECDEFF',
          navy: '#0E1C29',
        },
        mac: {
          red: '#FF5F57',
          yellow: '#FEBC2E',
          green: '#28C840',
        },
      },
      fontFamily: {
        display: ['var(--font-outfit)', 'Outfit', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'hero-xl': ['5rem', { lineHeight: '1em', letterSpacing: '-0.03em' }],      // 80px
        'section-xl': ['3.875rem', { lineHeight: '1em', letterSpacing: '-0.03em' }], // 62px
        'section-lg': ['3.5rem', { lineHeight: '1em', letterSpacing: '-0.03em' }],   // 56px
        'footer-xl': ['4rem', { lineHeight: '1.1em', letterSpacing: '-0.03em' }],    // 64px
        'footer-sub': ['1.625rem', { lineHeight: '0.9em', letterSpacing: '0.92em' }],// 26px
        'card-title': ['1.5rem', { lineHeight: '1.3em', letterSpacing: '-0.03em' }], // 24px
        'category': ['1.375rem', { lineHeight: '1.2em', letterSpacing: '0em' }],     // 22px
      },
      borderRadius: {
        card: '24px',
        panel: '20px',
        pill: '999px',
        tag: '10px',
      },
      boxShadow: {
        dock: '0 18px 40px -18px rgba(0, 0, 0, 0.55)',
        browser: '0 -2px 30px rgba(0, 0, 0, 0.18)',
        'browser-hover': '0 12px 36px rgba(0, 0, 0, 0.16)',
        'subtle-dark': '1px 2px #4A4A4A',
      },
      maxWidth: {
        portfolio: '1200px',
      },
      transitionTimingFunction: {
        'browser-pan': 'cubic-bezier(0.45, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
