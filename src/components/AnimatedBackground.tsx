"use client";

/**
 * AnimatedBackground — Fondo cinematográfico NOKTA.
 *
 * Capas (de atrás hacia adelante):
 *   1. Gradiente radial de profundidad (negro base)
 *   2. Halos ambientales aqua + naranja (muy suaves)
 *   3. Anillos tipo sonar / radar (SVG, aqua oscuro)
 *   4. Líneas técnicas horizontales (muy sutiles)
 *   5. Partículas a la deriva (puntos de datos)
 *   6. Grano de textura cinematográfico (noise overlay)
 *   7. Viñeta perimetral (oscurece bordes)
 *
 * Todas las posiciones son deterministas para evitar desajuste de
 * hidratación servidor↔cliente. No usa JS por fotograma — solo CSS.
 */

/* Posiciones deterministas de partículas */
const PARTICLES = [
  { x: 7,  y: 16, r: 0.9, d: 0,   o: 0.45 },
  { x: 19, y: 58, r: 0.7, d: 1.8, o: 0.35 },
  { x: 31, y: 28, r: 1.1, d: 0.9, o: 0.5  },
  { x: 44, y: 74, r: 0.8, d: 2.4, o: 0.3  },
  { x: 57, y: 20, r: 1.0, d: 1.2, o: 0.55 },
  { x: 66, y: 52, r: 0.7, d: 0.5, o: 0.4  },
  { x: 75, y: 36, r: 1.1, d: 2.0, o: 0.35 },
  { x: 84, y: 68, r: 0.8, d: 0.7, o: 0.45 },
  { x: 91, y: 26, r: 0.6, d: 2.8, o: 0.3  },
  { x: 13, y: 82, r: 0.9, d: 1.4, o: 0.4  },
  { x: 37, y: 48, r: 0.6, d: 2.1, o: 0.3  },
  { x: 51, y: 42, r: 1.0, d: 0.6, o: 0.5  },
  { x: 71, y: 12, r: 0.7, d: 1.7, o: 0.35 },
  { x: 87, y: 50, r: 0.9, d: 0.3, o: 0.4  },
  { x: 25, y: 38, r: 0.6, d: 2.5, o: 0.3  },
  { x: 62, y: 86, r: 0.8, d: 0.8, o: 0.35 },
  { x: 48, y: 62, r: 1.0, d: 1.6, o: 0.45 },
  { x: 78, y: 90, r: 0.7, d: 3.0, o: 0.3  },
];

/* Parámetros de las curvas de contorno / batimetría */
const CONTOURS = [12, 28, 44, 60, 76];

/* Anillos de sonar: [cx, cy, animDelay] en porcentaje del viewport */
const SONAR_RINGS = [
  { cx: "20%", cy: "30%", delay: "0s"   },
  { cx: "75%", cy: "65%", delay: "1.4s" },
  { cx: "50%", cy: "15%", delay: "2.8s" },
];

export default function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#0D0D0D]"
    >
      {/* ── 1. Halos ambientales ─────────────────────────────────── */}
      {/* Halo aqua principal — arriba izquierda */}
      <div
        className="absolute -left-[20%] -top-[20%] h-[65vh] w-[65vh] rounded-full bg-[#0E6B76]/15 blur-[130px] animate-pulse-soft"
        style={{ animationDelay: "0s" }}
      />
      {/* Halo aqua secundario — abajo derecha */}
      <div
        className="absolute right-[-12%] bottom-[-10%] h-[55vh] w-[55vh] rounded-full bg-[#0E6B76]/10 blur-[140px] animate-pulse-soft"
        style={{ animationDelay: "2.5s" }}
      />
      {/* Acento naranja muy puntual — arriba derecha */}
      <div
        className="absolute right-[5%] top-[8%] h-[22vh] w-[22vh] rounded-full bg-[#FF4D2D]/5 blur-[90px] animate-pulse-soft"
        style={{ animationDelay: "1.2s" }}
      />
      {/* Carbon depth — centro */}
      <div className="absolute left-1/3 top-1/3 h-[50vh] w-[50vh] rounded-full bg-[#0E6B76]/6 blur-[160px]" />

      {/* ── 2. Anillos de sonar / radar ──────────────────────────── */}
      <div className="absolute inset-0">
        {SONAR_RINGS.map((ring, i) => (
          <div
            key={i}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: ring.cx, top: ring.cy }}
          >
            {[0, 0.7, 1.4].map((extra) => (
              <div
                key={extra}
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#0E6B76]/20"
                style={{
                  width:  "160px",
                  height: "160px",
                  animation: `sonar-ring 3.5s ease-out ${parseFloat(ring.delay) + extra}s infinite`,
                }}
              />
            ))}
            {/* Punto central del sonar */}
            <div className="absolute -translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-[#0E6B76]/50" />
          </div>
        ))}
      </div>

      {/* ── 3. Líneas técnicas horizontales (batimetría / contorno) ── */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.12]"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="contour-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"   stopColor="#0E6B76" stopOpacity="0" />
            <stop offset="35%"  stopColor="#1EB3C3" stopOpacity="0.9" />
            <stop offset="65%"  stopColor="#1EB3C3" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#0E6B76" stopOpacity="0" />
          </linearGradient>
        </defs>
        {CONTOURS.map((cy, i) => (
          <path
            key={cy}
            d={`M -5 ${cy} Q 20 ${cy - 5 - i}, 50 ${cy} T 105 ${cy + 2}`}
            fill="none"
            stroke="url(#contour-grad)"
            strokeWidth="0.2"
          />
        ))}
        {/* Líneas verticales muy sutiles de cuadrícula técnica */}
        {[20, 40, 60, 80].map((cx) => (
          <line
            key={cx}
            x1={cx} y1="0" x2={cx} y2="100"
            stroke="#0E6B76"
            strokeWidth="0.08"
            strokeOpacity="0.4"
          />
        ))}
      </svg>

      {/* ── 4. Partículas (nieve marina / datos en drift) ─────────── */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
      >
        {PARTICLES.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={p.r / 8}
            fill="#1EB3C3"
            className="animate-drift-slow"
            style={{ animationDelay: `${p.d}s`, opacity: p.o }}
          />
        ))}
        {/* Partículas de acento naranja (mínimas) */}
        <circle cx="15" cy="45" r="0.08" fill="#FF4D2D" opacity="0.6" className="animate-drift-slow" style={{ animationDelay: "1s" }} />
        <circle cx="70" cy="30" r="0.07" fill="#FF4D2D" opacity="0.5" className="animate-drift-slow" style={{ animationDelay: "3.2s" }} />
        <circle cx="85" cy="75" r="0.09" fill="#FF4D2D" opacity="0.4" className="animate-drift-slow" style={{ animationDelay: "2s" }} />
      </svg>

      {/* ── 5. Grano cinematográfico (noise overlay) ──────────────── */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        }}
      />

      {/* ── 6. Viñeta perimetral ─────────────────────────────────── */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_rgba(13,13,13,0.88)_100%)]" />

      {/* Franja superior e inferior oscuras para profundidad */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0D0D0D] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0D0D0D] to-transparent" />
    </div>
  );
}
