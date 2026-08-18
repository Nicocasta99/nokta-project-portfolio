"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import type { Project } from "@/data";
import { fadeUp, viewportOnce } from "@/lib/motion";

export default function FeaturedProject({ project }: { project: Project }) {
  const t = useTranslations("projects");
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className="group overflow-hidden rounded-2xl border border-steel/60 bg-[#111] transition-all duration-500 hover:border-petrol/30 hover:shadow-[0_0_50px_-12px_rgba(14,107,118,0.3)]"
    >
      <div className="grid lg:grid-cols-[45%_55%]">

        {/* ── Texto ──────────────────────────────────────────── */}
        <div className="relative z-10 flex flex-col justify-center gap-6 p-8 md:p-12">
          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-amber/40 bg-amber/10 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber">
              {t("featuredLabel")}
            </span>
            <span className="rounded-full border border-petrol/35 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-petrol-glow">
              {project.category}
            </span>
            {project.domainTag && (
              <span className="rounded-full border border-steel/50 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-mist/70">
                {project.domainTag}
              </span>
            )}
            <span className="font-mono text-[10px] text-slate">{project.year}</span>
          </div>

          {/* Title */}
          <h3 className="font-display text-2xl font-bold leading-snug text-bone md:text-3xl">
            {project.title}
          </h3>

          {/* Description */}
          <p className="max-w-md text-base leading-relaxed text-mist">
            {project.description}
          </p>

          {/* Tools */}
          <div className="flex flex-wrap gap-1.5">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-steel/50 px-2.5 py-0.5 font-mono text-[9px] text-mist/70"
              >
                {tool}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href={`/proyectos/${project.slug}`}
              className="group/cta relative overflow-hidden rounded-full bg-amber px-7 py-3 text-sm font-semibold text-[#0D0D0D] transition-transform hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(255,77,45,0.4)]"
            >
              {t("viewCaseStudy")}
              <span className="ml-2 inline-block transition-transform group-hover/cta:translate-x-1">→</span>
            </Link>
            {project.confidentiality && (
              <span className="font-mono text-[10px] text-slate/60">
                🔒 {project.confidentiality}
              </span>
            )}
          </div>
        </div>

        {/* ── Imagen ──────────────────────────────────────────── */}
        <div className="relative min-h-[280px] overflow-hidden bg-[#111] lg:min-h-[440px]">
          <Image
            src={project.cover}
            alt={project.title}
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            priority
          />
          {/* Gradient — fade into left on desktop, fade from bottom on mobile */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#111]/70 lg:via-[#111]/10 lg:to-transparent" />
        </div>
      </div>

      {/* Accent line at bottom */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-amber/30 to-transparent" />
    </motion.div>
  );
}
