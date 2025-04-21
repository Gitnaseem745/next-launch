import type { Config } from "tailwindcss";
import "tailwindcss-animate";

export default {
    content: [
      "./pages/**/*.{js,ts,jsx,tsx,mdx}",
      "./components/**/*.{js,ts,jsx,tsx,mdx}",
      "./sections/**/*.{js,ts,jsx,tsx,mdx}",
      "./config/**/*.{js,ts,jsx,tsx,mdx}",
      "./animations/**/*.{js,ts,jsx,tsx,mdx}",
      "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
      extend: {
        animation: {
            scroll:
              "scroll var(--animation-duration, 40s) var(--animation-direction, forwards) linear infinite",
          },
          keyframes: {
            scroll: {
              to: {
                transform: "translateX(calc(-50% - 0.5rem))",
              },
            },
          },
        fontFamily: {
          sans: ["Inter", "Arial", "sans-serif"],
        },
        colors: {
          background: "var(--background)",
          "text-color": "var(--text)",
          "text-disabled": "var(--text-disabled)",
          "heading-color": "var(--heading)",
          "subtext-color": "var(--subtext)",
          "badge-color": "var(--badge)",
          "link-color": "var(--link)",
          "link-disabled": "var(--link-disabled)",
          "border-color": "var(--border)",
          "border-disabled": "var(--border-disabled)",
          "border-highlight": "var(--border-highlight)",
          "card-bg": "var(--card-bg)",
          "card-bg-disabled": "var(--card-bg-disabled)",
          "button-bg": "var(--button-bg)",
          "button-hover": "var(--button-hover)",
          "button-active": "var(--button-active)",
        },
      },
    },
    plugins: [],
  } satisfies Config;
