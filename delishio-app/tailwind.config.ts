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
        plum: '#230C33',
        aubergine: '#2F1342',
        coral: '#FF4D3D',
        lime: '#C6FF33',
        chalk: '#FAF8F5',
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      boxShadow: {
        'lime-glow': '0 0 20px rgba(198, 255, 51, 0.35)',
        'coral-glow': '0 10px 28px rgba(255, 77, 61, 0.42)',
      },
    },
  },
  plugins: [],
};

export default config;
