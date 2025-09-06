import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      animation: {
        typing: "typing 3s steps(20) 1s forwards, blink 0.75s step-end infinite, hideCursor 1s 3s forwards",
      },
      keyframes: {
        typing: {
          "0%": { width: "0" },  // Start with no width (text is hidden)
          "100%": { width: "360px" },  // Expand to full width (reveal text)
        },
        blink: {
          "50%": { borderColor: "transparent" },
        },
        hideCursor: {
          "0%": { borderColor: "black" },
          "100%": { borderColor: "transparent" },
        },
      },
      screens: {
        'tablet': { max: '1112px'},
        'ipad': { max: '768px' },
        'mobile': { max: '640px' },
      }
    },
  },
  plugins: [],
} satisfies Config;
