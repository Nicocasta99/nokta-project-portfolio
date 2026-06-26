"use client";

import { motion } from "framer-motion";
import type { Project } from "@/data/projects";
import { fadeUp, viewportOnce, cn } from "@/lib/motion";

/* Secciones narrativas del caso de estudio */
const SECTIONS = [
  { key: "context",  label: "Contexto",  number: "01", accent: false },
  { key: "problem",  label: "Problema",  number: "02", accent: false },
  { key: "solution", label: "Solución",  number: "03", accent: false },
  { key: "process",  label: "Proceso",   number: "04", accent: false },
  { key: "impact",   label: "Impacto",   number: "05", accent: true  },
] as const;

type SectionKey = (typeof SECTIONS)[number]["key"];

function getSectionText(project: Project, key: SectionKey): string {
  const map: Record<SectionKey, string> = {
    context:  project.context,
    problem:  project.problem,
    solution: project.solution,
    process:  project.process,
    impact:   project.impact,
  };
  return map[key];
}

function CaseSection({
  number,
  label,
  text,
  accent,
}: {
  number: string;
  label: string;
  text: string;
  accent: boolean;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className="grid gap-6 md:grid-cols-[140px_1fr]"
    >
      {/* Left: coordinate + label */}
      <div className="flex items-baseline gap-3 md:flex-col md:items-start md:gap-2">
        <span className="font-mono text-[10px] text-slate">{number}</span>
        <span
          className={cn(
            "font-display text-sm font-semibold uppercase tracking-widest",
            accent ? "text-amber" : "text-petrol-glow"
          )}
        >
          {label}
        </span>
      </div>

      {/* Right: body text */}
      <p className="text-base leading-relaxed text-bone/80">{text}</p>
    </motion.div>
  );
}

export default function ProjectCaseStudy({ project }: { project: Project }) {
  return (
    <article className="shell py-12">
      <div className="mx-auto max-w-4xl">

        {/* ── Narrative sections ───────────────────────────── */}
        <div className="space-y-12 divide-y divide-steel/30">
          {SECTIONS.map((s, i) => (
            <div key={s.key} className={i > 0 ? "pt-12" : ""}>
              <CaseSection
                number={s.number}
                label={s.label}
                text={getSectionText(project, s.key)}
                accent={s.accent}
              />
            </div>
          ))}
        </div>

        {/* ── Tools ───────────────────────────────────────────── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-16 rounded-2xl border border-steel/50 bg-[#111111]/80 p-8"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px flex-1 bg-steel/40" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-petrol-glow">
              Herramientas utilizadas
            </span>
            <span className="h-px flex-1 bg-steel/40" />
          </div>
          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-petrol/25 bg-petrol/5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-petrol-glow"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>

        {/* ── Visual highlights ─────────────────────────────── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-5 rounded-2xl border border-steel/50 bg-[#111111]/80 p-8"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px flex-1 bg-steel/40" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-amber/70">
              Aspectos visuales destacados
            </span>
            <span className="h-px flex-1 bg-steel/40" />
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {project.visualHighlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-mist/80">
                <span className="mt-[5px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber/60" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* ── Confidentiality note ──────────────────────────── */}
        {project.confidentiality && (
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="mt-5 rounded-xl border border-steel/30 px-6 py-4 text-center"
          >
            <p className="font-mono text-[11px] leading-relaxed text-slate/60">
              🔒 {project.confidentiality} — Este caso documenta el enfoque metodológico y los resultados
              de forma anonimizada, respetando acuerdos de confidencialidad.
            </p>
          </motion.div>
        )}
      </div>
    </article>
  );
}
