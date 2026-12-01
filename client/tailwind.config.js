export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f0e6d2",
        "paper-2": "#e8dcc2",
        "paper-3": "#d9c9a8",
        "paper-4": "#c9b88f",
        ink: "#1c110c",
        "ink-2": "#3d2b22",
        "ink-3": "#6b5545",
        "ink-4": "#998270",
        "ink-night": "#0a0706",
        burgundy: "#4a1a1a",
        "burgundy-2": "#6b2424",
        crimson: "#c22a22",
        "crimson-2": "#e03a30",
        ember: "#e03a30",
        "ember-dim": "#8a2620",
        brass: "#a87b34",
        "brass-2": "#c9a05a",
        night: "#0d0807",
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        sans: ["'Instrument Sans'", "system-ui", "sans-serif"],
        mono: ["'IBM Plex Mono'", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        annotation: "0.28em",
        spine: "0.45em",
      },
      boxShadow: {
        "ember-sm": "0 0 12px -2px rgba(224,58,48,0.35)",
        "ember-md": "0 0 28px -4px rgba(224,58,48,0.45)",
      },
      keyframes: {
        thread_pulse: {
          "0%,100%": {
            opacity: "0.55",
            filter: "drop-shadow(0 0 3px rgba(194,42,34,0.5))",
          },
          "50%": {
            opacity: "1",
            filter: "drop-shadow(0 0 12px rgba(224,58,48,0.9))",
          },
        },
      },
      animation: {
        "thread-pulse": "thread_pulse 3.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};