import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0D1117',
        sidebar: '#161B22',
        card: '#1C2333',
        accent: '#1F6FEB',
        success: '#3FB950',
        danger: '#F85149',
        'text-primary': '#E6EDF3',
        border: '#30363D',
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
