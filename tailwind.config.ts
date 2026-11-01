import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F7F7F4",
        ink: "#17191C",
        muted: "#6B6F77",
        accent: { DEFAULT: "#355CDE", dark: "#2848b8", soft: "#E8EDFC" },
        lime: "#D9F36A",
        line: "#E7E7E1",
        card: "#FFFFFF",
      },
      fontFamily: {
        heading: ["var(--font-manrope)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(23,25,28,0.04)",
        lift: "0 6px 20px -8px rgba(23,25,28,0.14)",
      },
      borderRadius: { xl: "12px", "2xl": "16px" },
    },
  },
  plugins: [],
};
export default config;
