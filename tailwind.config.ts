import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a",
        },
        surface: {
          DEFAULT: "#ffffff",
          secondary: "#f8faff",
          tertiary: "#eff6ff",
        },
      },
      fontFamily: {
        display: ["var(--font-syne)", "sans-serif"],
        body:    ["var(--font-dm-sans)", "sans-serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(ellipse 80% 60% at 50% -10%, #bfdbfe 0%, transparent 70%)",
        "card-gradient":
          "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(239,246,255,0.8) 100%)",
        "blue-mesh":
          "radial-gradient(at 40% 20%, #dbeafe 0px, transparent 50%), radial-gradient(at 80% 0%, #bfdbfe 0px, transparent 50%), radial-gradient(at 0% 50%, #eff6ff 0px, transparent 50%)",
      },
      boxShadow: {
        glass: "0 4px 24px rgba(37, 99, 235, 0.08), 0 1px 2px rgba(37, 99, 235, 0.04)",
        "glass-hover": "0 8px 40px rgba(37, 99, 235, 0.14), 0 2px 8px rgba(37, 99, 235, 0.06)",
        card:  "0 2px 16px rgba(0,0,0,0.06)",
        "card-hover": "0 8px 32px rgba(37, 99, 235, 0.12)",
        glow:  "0 0 40px rgba(59, 130, 246, 0.25)",
      },
      animation: {
        "fade-up":    "fadeUp 0.6s ease forwards",
        "fade-in":    "fadeIn 0.4s ease forwards",
        "slide-right":"slideRight 0.5s ease forwards",
        float:        "float 3s ease-in-out infinite",
        shimmer:      "shimmer 2s linear infinite",
        pulse_slow:   "pulse 3s ease-in-out infinite",
      },
      keyframes: {
        fadeUp:    { "0%": { opacity:"0", transform:"translateY(24px)" }, "100%": { opacity:"1", transform:"translateY(0)" } },
        fadeIn:    { "0%": { opacity:"0" }, "100%": { opacity:"1" } },
        slideRight:{ "0%": { opacity:"0", transform:"translateX(-20px)" }, "100%": { opacity:"1", transform:"translateX(0)" } },
        float:     { "0%,100%": { transform:"translateY(0px)" }, "50%": { transform:"translateY(-8px)" } },
        shimmer:   { "0%": { backgroundPosition:"200% 0" }, "100%": { backgroundPosition:"-200% 0" } },
      },
    },
  },
  plugins: [],
};

export default config;
