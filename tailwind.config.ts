const token = (name: string) => `rgb(var(--${name}-rgb) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  // Touch screens fire a false hover on tap; keep hover effects for real pointers.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      // RGB values support opacity modifiers and change with the active surface.
      colors: {
        surface: token("surface"),
        card: token("card"),
        rule: token("rule"),
        body: token("body"),
        muted: token("muted"),
        accent: token("accent"),
        "on-accent": token("on-accent"),
      },
      fontFamily: {
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        mono: ['"DM Mono"', "ui-monospace", "monospace"],
      },
      fontSize: {
        hero: ["clamp(2.75rem, 1.6rem + 4.2vw, 5.25rem)", { lineHeight: "1", letterSpacing: "-0.02em" }],
        poster: ["clamp(2.3rem, 13.5vw, 5rem)", { lineHeight: "0.95", letterSpacing: "-0.025em" }],
        "poster-wide": ["clamp(3.2rem, min(7.2vw, 13.5svh), 8.5rem)", { lineHeight: "0.96", letterSpacing: "-0.025em" }],
        title: ["clamp(2.75rem, 1.7rem + 4vw, 5.5rem)", { lineHeight: "1.03", letterSpacing: "-0.02em" }],
        subtitle: ["clamp(1.9rem, 1.6rem + 1vw, 2.5rem)", { lineHeight: "1.06", letterSpacing: "-0.015em" }],
        small: ["0.75rem", { lineHeight: "1.4", letterSpacing: "0.02em" }],
      },
      borderColor: { DEFAULT: token("rule") },
      spacing: { gutter: "var(--gutter)", header: "var(--header)" },
    },
  },
  plugins: [],
};
