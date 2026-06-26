import type { Config } from "tailwindcss";

/**
 * Sistema de diseño NOKTA — Paleta oficial de marca.
 * Negro, Carbón, Aqua Oscuro, Rojo Naranja, Blanco Roto.
 * Para cambiar la identidad visual, edita estos valores y todo el sitio se actualiza.
 */
const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Fondos ──────────────────────────────────────────────
        noir: "#0D0D0D",      // NOKTA Black — fondo principal
        abyss: "#111111",     // superficie base
        trench: "#1F1F1F",    // NOKTA Carbon — tarjetas / paneles
        steel: "#2E3030",     // bordes / separadores (NOKTA support gray)

        // ── Acento primario: Aqua Oscuro ────────────────────────
        petrol: {
          DEFAULT: "#0E6B76", // NOKTA Aqua
          deep: "#07434A",    // aqua profundo (fondos de acento)
          glow: "#1EB3C3",    // aqua brillante (texto acento, iconos)
        },

        // ── Acento secundario: mantenido como apoyo ─────────────
        forest: {
          DEFAULT: "#164D44",
          deep: "#0A2820",
        },

        // ── Acento de énfasis: Rojo Naranja NOKTA ───────────────
        amber: "#FF4D2D",     // NOKTA Orange — llamadas a acción, alertas

        // ── Texto ───────────────────────────────────────────────
        bone: "#F4F1EC",      // NOKTA Off-white — texto principal
        mist: "#8C8C8C",      // NOKTA Gray — texto secundario
        slate: "#5B6570",     // texto terciario / captions

        // ── Aliases explícitos de marca (para referencia) ───────
        "nokta-black":    "#0D0D0D",
        "nokta-carbon":   "#1F1F1F",
        "nokta-aqua":     "#0E6B76",
        "nokta-orange":   "#FF4D2D",
        "nokta-offwhite": "#F4F1EC",
        "nokta-gray":     "#8C8C8C",
      },

      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans:    ["var(--font-body)",    "system-ui", "sans-serif"],
        mono:    ["var(--font-mono)",    "ui-monospace", "monospace"],
      },

      letterSpacing: {
        widest2: "0.35em",
      },

      maxWidth: {
        shell: "1240px",
      },

      keyframes: {
        "drift-slow": {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "50%":       { transform: "translate3d(0,-18px,0)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.3" },
          "50%":       { opacity: "0.65" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "sonar-ring": {
          "0%":   { transform: "scale(0.85)", opacity: "0.6" },
          "100%": { transform: "scale(2.2)",  opacity: "0" },
        },
        "fade-up": {
          "0%":   { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },

      animation: {
        "drift-slow":  "drift-slow 9s ease-in-out infinite",
        "pulse-soft":  "pulse-soft 7s ease-in-out infinite",
        shimmer:       "shimmer 6s linear infinite",
        "sonar-ring":  "sonar-ring 3.5s ease-out infinite",
        "fade-up":     "fade-up 0.6s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
