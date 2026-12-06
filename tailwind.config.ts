import type { Config } from "tailwindcss";

const c = (v: string) => `rgb(var(${v}) / <alpha-value>)`;

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: c("--bg"),
        surface: c("--surface"),
        fg: c("--fg"),
        muted: c("--muted"),
        gold: c("--gold"),
        indigo: c("--indigo"),
        line: c("--line"),
      },
      fontFamily: {
        display: ["'Space Grotesk Variable'", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["'Inter Variable'", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["'Playfair Display Variable'", "Georgia", "serif"],
      },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0) rotate(0deg)" }, "50%": { transform: "translateY(-18px) rotate(6deg)" } },
        shimmer: { "0%": { backgroundPosition: "0% 50%" }, "100%": { backgroundPosition: "200% 50%" } },
        scroll: { "0%": { transform: "translateY(-100%)" }, "100%": { transform: "translateY(200%)" } },
        spin360: { to: { transform: "rotate(360deg)" } },
      },
      animation: {
        float: "float 9s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
        scroll: "scroll 2s cubic-bezier(.7,0,.3,1) infinite",
        spin360: "spin360 8s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
