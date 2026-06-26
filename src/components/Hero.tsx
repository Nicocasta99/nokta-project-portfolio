"use client";

/**
 * Hero — Apertura cinematográfica NOKTA.
 * Panel derecho rediseñado: capacidades técnicas con barras de señal animadas.
 */
import Link from "next/link";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { fadeUp, stagger } from "@/lib/motion";

/* Capacidades mostradas en el panel derecho */
const CAPABILITIES = [
  { name: "Python",       cat: "Core Language",  pct: 94, accent: true  },
  { name: "Power BI",     cat: "Data Viz · BI",  pct: 98, accent: false },
  { name: "SQL",          cat: "Databases",       pct: 88, accent: false },
  { name: "ML / AI",      cat: "Modelos · Data",  pct: 76, accent: true  },
  { name: "Automation",   cat: "ETL · Scripts",   pct: 85, accent: false },
];

const TOOLS = ["Flask", "Streamlit", "pandas", "scikit-learn", "Git", "Power Query"];

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-24">
      <div className="shell grid w-full gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">

        {/* ── Columna de texto ─────────────────────────────────── */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="relative z-10"
        >
          {/* Eyebrow */}
          <motion.span
            variants={fadeUp}
            className="eyebrow inline-flex items-center gap-2"
          >
            <span className="h-px w-8 bg-amber/60" />
            Portafolio digital · {profile.location}
          </motion.span>

          {/* Título principal */}
          <motion.h1
            variants={fadeUp}
            className="mt-6 font-display leading-[0.88] tracking-tight"
            style={{ fontSize: "clamp(3.8rem, 13vw, 9.5rem)" }}
          >
            <span className="block text-gradient font-extrabold">NOKTA</span>
            <span className="block font-extrabold text-bone/90">Project</span>
          </motion.h1>

          {/* Autor */}
          <motion.p
            variants={fadeUp}
            className="mt-4 font-mono text-sm uppercase tracking-widest2 text-mist"
          >
            by {profile.owner}
          </motion.p>

          {/* Descripción profesional */}
          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-lg text-base leading-relaxed text-bone/65 sm:text-[1.05rem]"
          >
            Portafolio de ingeniería, datos, automatización y pensamiento visual.
            Ingeniería de petróleos traducida al lenguaje de los datos.
          </motion.p>

          {/* Roles */}
          <motion.ul
            variants={fadeUp}
            className="mt-7 flex flex-wrap gap-x-4 gap-y-2"
          >
            {profile.roles.map((role, i) => (
              <li key={role} className="flex items-center gap-3 text-sm text-mist">
                {i > 0 && <span className="h-1 w-1 rounded-full bg-amber/50" />}
                <span>{role}</span>
              </li>
            ))}
          </motion.ul>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-3">
            {/* Botón primario — naranja NOKTA */}
            <Link
              href="/sobre-mi"
              className="group relative overflow-hidden rounded-full bg-amber px-7 py-3 text-sm font-semibold text-[#0D0D0D] transition-transform hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(255,77,45,0.4)]"
            >
              Ver perfil
              <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
            </Link>

            <Link
              href="/servicios"
              className="rounded-full border border-steel px-7 py-3 text-sm font-semibold text-bone transition-colors hover:border-petrol hover:bg-petrol-deep/20"
            >
              Servicios
            </Link>

            <Link
              href="/contacto"
              className="rounded-full px-7 py-3 text-sm font-semibold text-mist transition-colors hover:text-bone"
            >
              Contacto
            </Link>
          </motion.div>

          {/* Slogan micro */}
          <motion.p
            variants={fadeUp}
            className="mt-8 font-mono text-[10px] uppercase tracking-[0.3em] text-amber/50"
          >
            Presencia · Profundidad · Precisión
          </motion.p>
        </motion.div>

        {/* ── Panel de capacidades técnicas ────────────────────── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.35 }}
          className="relative hidden lg:block"
        >
          <div className="relative overflow-hidden rounded-2xl border border-steel/50 bg-[#111111]/90 p-7 backdrop-blur-sm">

            {/* Acento naranja: línea superior */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber/70 to-transparent" />

            {/* Header del panel */}
            <div className="mb-7 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-widest text-slate">
                {"// Capacidades técnicas"}
              </span>
              <span className="font-mono text-[10px] text-amber">v.2026</span>
            </div>

            {/* Filas de capacidades con barra de señal */}
            <div className="space-y-5">
              {CAPABILITIES.map((cap, i) => (
                <div key={cap.name}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-display text-base font-bold text-bone">
                      {cap.name}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] text-slate">{cap.cat}</span>
                      <span
                        className={`h-2 w-2 rounded-full ${cap.accent ? "bg-amber shadow-[0_0_6px_2px_rgba(255,77,45,0.5)]" : "bg-petrol-glow shadow-[0_0_6px_2px_rgba(30,179,195,0.4)]"}`}
                      />
                    </div>
                  </div>
                  {/* Barra de señal animada */}
                  <div className="h-px bg-steel/60">
                    <motion.div
                      className={`h-px ${cap.accent ? "bg-gradient-to-r from-amber via-amber/60 to-transparent" : "bg-gradient-to-r from-petrol-glow via-petrol-glow/50 to-transparent"}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${cap.pct}%` }}
                      transition={{ duration: 1.2, delay: 0.4 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Separador */}
            <div className="my-6 h-px bg-steel/30" />

            {/* Pills de herramientas adicionales */}
            <div>
              <p className="mb-3 font-mono text-[9px] uppercase tracking-widest text-slate">
                + Herramientas
              </p>
              <div className="flex flex-wrap gap-1.5">
                {TOOLS.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-steel/50 px-2.5 py-0.5 font-mono text-[9px] text-mist/80"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Tagline al fondo */}
            <p className="mt-5 font-mono text-[9px] leading-relaxed text-slate/60">
              {profile.tagline}
            </p>
          </div>
        </motion.div>
      </div>

      {/* ── Indicador de scroll ───────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest text-slate">
          Descender
        </span>
        <span className="h-10 w-px bg-gradient-to-b from-amber/40 to-transparent" />
      </motion.div>
    </section>
  );
}
