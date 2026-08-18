"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import type { Project } from "@/data";
import { fadeUp, stagger } from "@/lib/motion";

export default function ProjectDetailHero({ project }: { project: Project }) {
  const t = useTranslations("projects");
  return (
    <header className="relative">
      {/* ── Cover image ──────────────────────────────────── */}
      <div className="relative h-[48vh] min-h-[320px] w-full overflow-hidden bg-[#111] md:h-[58vh]">
        <Image
          src={project.cover}
          alt={project.title}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/30 via-transparent to-[#0D0D0D]" />
        {/* Lateral vignette */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(13,13,13,0.4)_0%,transparent_30%,transparent_70%,rgba(13,13,13,0.4)_100%)]" />
      </div>

      {/* ── Text — floats over the bottom of the image ───── */}
      <div className="shell relative z-10 -mt-36 pb-8 pt-0">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          {/* Back link */}
          <motion.div variants={fadeUp}>
            <Link
              href="/proyectos"
              className="mb-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-mist/70 transition-colors hover:text-bone"
            >
              <span>←</span> {t("backToProjects")}
            </Link>
          </motion.div>

          {/* Badges */}
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-petrol/40 bg-[#0D0D0D]/80 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-petrol-glow backdrop-blur">
              {project.category}
            </span>
            {project.domainTag && (
              <span className="rounded-full border border-steel/50 bg-[#0D0D0D]/80 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-mist/70 backdrop-blur">
                {t("domainLabel")}: {project.domainTag}
              </span>
            )}
            <span className="font-mono text-[10px] text-slate">{project.year}</span>
            <span className="rounded-full border border-steel/50 bg-[#0D0D0D]/80 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-mist/80 backdrop-blur">
              {project.status}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={fadeUp}
            className="mt-5 font-display text-[clamp(2rem,5vw,3.8rem)] font-extrabold leading-[0.95] tracking-tight text-bone"
          >
            {project.title}
          </motion.h1>

          {/* Description */}
          <motion.p variants={fadeUp} className="mt-5 max-w-2xl text-lg leading-relaxed text-mist">
            {project.description}
          </motion.p>

          {/* Tool tags */}
          <motion.div variants={fadeUp} className="mt-6 flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-steel/50 bg-[#0D0D0D]/60 px-2.5 py-1 font-mono text-[10px] text-mist/70 backdrop-blur"
              >
                {tool}
              </span>
            ))}
          </motion.div>

          {/* Confidentiality */}
          {project.confidentiality && (
            <motion.p variants={fadeUp} className="mt-5 font-mono text-[11px] text-slate/60">
              🔒 {project.confidentiality}
            </motion.p>
          )}
        </motion.div>
      </div>
    </header>
  );
}
