/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#121212", // page background
        surface: "#1c1c1c", // image/card placeholder
        raised: "#2f2f2f", // chips, inputs
        line: "rgba(255,255,255,0.08)", // dividers
        ink: "#FFFFFF", // primary text
        muted: "#ABABAB", // secondary text
        live: "#00FF40", // availability dot
      },
      fontFamily: {
        sans: ["Switzer", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tight: "-0.03em",
        tighter: "-0.05em",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};
