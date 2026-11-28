/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          canvas: "#101114",
        },
        surface: {
          secondary: "#191B20",
          elevated: "#22252C",
        },
        border: {
          subtle: "#262930",
          hover: "#383D48",
        },
        text: {
          primary: "#F5F5F5",
          secondary: "#A1A1AA",
          muted: "#71717A",
        },
        accent: {
          blue: "#93B4FF",
          glow: "rgba(147, 180, 255, 0.12)",
          hover: "#B6CDFF",
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'Geist',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        mono: [
          '"JetBrains Mono"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace',
        ],
      },
      maxWidth: {
        '5xl': '64rem', // 1024px
        '6xl': '72rem', // 1152px
      },
    },
  },
  plugins: [],
};
