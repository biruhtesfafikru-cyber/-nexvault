import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0A0E1A',
        'bg-secondary': '#0F1629',
        card: '#131C35',
        accent: '#00D4FF',
        'accent-secondary': '#7B61FF',
        success: '#00C27A',
        danger: '#FF4D6A',
        'text-primary': '#FFFFFF',
        'text-secondary': '#8B9EC8',
        border: '#1E2D4F',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-space-grotesk)', 'var(--font-inter)', 'sans-serif'],
      },
      fontSize: {
        base: '14px',
      },
    },
  },
  plugins: [],
};

export default config;
