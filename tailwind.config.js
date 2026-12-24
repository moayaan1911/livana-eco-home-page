/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#faf8ff",
        foreground: "#0a0612",
        primary: {
          50: "#f5f0ff",
          100: "#ede4ff",
          200: "#dcc8ff",
          300: "#c4a5ff",
          400: "#a87aff",
          500: "#8D51FF",
          600: "#7a3ae6",
          700: "#6228c4",
          800: "#4d1f9e",
          900: "#3d1878",
        },
        accent: {
          purple: "#8D51FF",
          pink: "#ec4899",
          cyan: "#06b6d4",
        },
        surface: {
          DEFAULT: "#ffffff",
          muted: "#f5f0ff",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-inter)", "Cal Sans", "Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "gradient-shift": "gradient-shift 8s ease infinite",
        "float": "float 6s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
        "marquee": "marquee 25s linear infinite",
        "pulse-slow": "pulse 4s ease-in-out infinite",
      },
      keyframes: {
        "gradient-shift": {
          "0%, 100%": { "background-position": "0% 50%" },
          "50%": { "background-position": "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          "0%": { "box-shadow": "0 0 20px rgba(141, 81, 255, 0.25)" },
          "100%": { "box-shadow": "0 0 40px rgba(141, 81, 255, 0.5)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
