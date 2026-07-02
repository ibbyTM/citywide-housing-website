/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        // All brand colours resolve to CSS variables (see src/index.css) so the
        // whole site can be re-skinned by switching `data-palette` on <html>.
        // Channels are space-separated RGB, enabling /opacity utilities.
        ink: "rgb(var(--ink) / <alpha-value>)",
        ivory: "rgb(var(--ivory) / <alpha-value>)",
        stone: "rgb(var(--stone) / <alpha-value>)",
        brass: {
          DEFAULT: "rgb(var(--brass) / <alpha-value>)",
          light: "rgb(var(--brass-light) / <alpha-value>)",
        },
        // Foreground colour for text/icons sitting on an accent fill.
        onAccent: "rgb(var(--on-accent) / <alpha-value>)",
        // Legacy token names mapped onto the same variables so existing
        // class names (navy / brand-blue / surface / body / …) keep working.
        navy: {
          DEFAULT: "rgb(var(--ink) / <alpha-value>)",
        },
        brand: {
          blue: "rgb(var(--brass) / <alpha-value>)",
          light: "rgb(var(--brass-light) / <alpha-value>)",
        },
        surface: "rgb(var(--surface) / <alpha-value>)",
        body: "rgb(var(--body) / <alpha-value>)",
        slateborder: "rgb(var(--slateborder) / <alpha-value>)",
        slatenav: "rgb(var(--slatenav) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Fraunces", "ui-serif", "Georgia", "serif"],
      },
      borderRadius: {
        card: "8px",
      },
      letterSpacing: {
        label: "0.15em",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(calc(-100% - var(--gap)))" },
        },
        "marquee-vertical": {
          from: { transform: "translateY(0)" },
          to: { transform: "translateY(calc(-100% - var(--gap)))" },
        },
      },
      animation: {
        marquee: "marquee var(--duration) linear infinite",
        "marquee-vertical": "marquee-vertical var(--duration) linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
