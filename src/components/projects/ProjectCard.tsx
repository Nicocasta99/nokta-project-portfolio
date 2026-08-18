"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import type { Project } from "@/data";
import { fadeUp, cn } from "@/lib/motion";

export default function ProjectCard({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  const t = useTranslations("projects");
  return (
    <motion.article
      variants={fadeUp}
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl border border-steel/60 bg-[#1F1F1F]/90 transition-all duration-500",
        "hover:border-petrol/40 hover:shadow-[0_0_30px_-6px_rgba(14,107,118,0.25)]",
        className
      )}
    >
      {/* Cover image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111]">
        <Image
          src={project.cover}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Status chip */}
        <div className="absolute right-3 top-3 z-10">
          <span className="rounded-full bg-[#0D0D0D]/80 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-petrol-glow backdrop-blur">
            {project.status}
          </span>
        </div>
        {/* Fade bottom edge */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#1F1F1F] to-transparent" />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        {/* Category + year */}
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-full border border-petrol/35 bg-[#0D0D0D]/70 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-petrol-glow">
            {project.category}
          </span>
          {project.domainTag && (
            <span className="rounded-full border border-steel/50 bg-[#0D0D0D]/70 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-mist/70">
              {project.domainTag}
            </span>
          )}
          <span className="font-mono text-[10px] text-slate">{project.year}</span>
        </div>

        {/* Title */}
        <h3 className="font-display text-lg font-semibold leading-snug text-bone">
          {project.title}
        </h3>

        {/* Short description */}
        <p className="text-sm leading-relaxed text-mist/80">
          {project.shortDescription}
        </p>

        {/* Tool pills */}
        <div className="flex flex-wrap gap-1.5">
          {project.tools.slice(0, 4).map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-steel/50 px-2 py-0.5 font-mono text-[9px] text-mist/70"
            >
              {tool}
            </span>
          ))}
          {project.tools.length > 4 && (
            <span className="rounded-full border border-steel/30 px-2 py-0.5 font-mono text-[9px] text-slate">
              +{project.tools.length - 4}
            </span>
          )}
        </div>

        {/* Footer: accent line + CTA */}
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="block h-px w-0 bg-amber/60 transition-all duration-500 group-hover:w-8" />
          <Link
            href={`/proyectos/${project.slug}`}
            className="group/btn flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-petrol-glow transition-colors hover:text-bone"
          >
            {t("viewCase")}
            <span className="inline-block transition-transform duration-300 group-hover/btn:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
