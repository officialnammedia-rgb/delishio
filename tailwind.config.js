/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        delishio: {
          bg: "#FAF7F2",         // Warm Alabaster Cream
          sand: "#F1ECE6",       // Soft Warm Linen
          surface: "#FFFFFF",    // Crisp White Cards
          dark: "#230C33",       // Deep Plum (Dark surfaces, maps, bags, headers)
          darkDeep: "#160622",   // Deeper Plum shadow tone
          ink: "#230C33",        // Deep Plum primary typography
          muted: "#655573",      // Plum-tinted slate secondary text
          ember: "#FF4D3D",      // Electric Coral (CTAs, active pills, takeaway boxes, route lines)
          emberDark: "#E03829",
          lime: "#B9F527",       // Electric Lime (Strictly ₹0 Platform Fee, Exact Menu Price, savings)
          limeInk: "#172B04",    // High-contrast ink on Electric Lime badges
          basil: "#4A7C10",
          cream: "#FAF7F2",
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '200% 50%' },
          '100%': { backgroundPosition: '-200% 50%' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'shimmer': 'shimmer 5.5s linear infinite',
        'fadeIn': 'fadeIn 0.25s ease-out forwards',
      }
    },
  },
  plugins: [],
};
