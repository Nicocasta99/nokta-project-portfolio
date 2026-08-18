"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { stagger, fadeUp, cn } from "@/lib/motion";
import type { Project } from "@/data";
import { getData } from "@/data";
import type { Locale } from "@/i18n/routing";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const t = useTranslations("projects");
  const { projectCategories } = getData(useLocale() as Locale);
  const allLabel = projectCategories[0];
  const [active, setActive] = useState<string>(allLabel);

  const filtered =
    active === allLabel
      ? projects
      : projects.filter((p) => p.category === active);

  const countFor = (cat: string) =>
    cat === allLabel
      ? projects.length
      : projects.filter((p) => p.category === cat).length;

  return (
    <div>
      {/* ── Filter chips ─────────────────────────────────── */}
      <div className="mb-10 flex flex-wrap gap-2">
        {projectCategories.map((cat) => {
          const count = countFor(cat);
          return (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={cn(
                "rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-all duration-300",
                active === cat
                  ? "border border-petrol/60 bg-petrol/10 text-petrol-glow"
                  : "border border-steel/50 text-mist hover:border-steel hover:text-bone"
              )}
            >
              {cat}
              <span className="ml-1.5 opacity-40 text-[9px]">({count})</span>
            </button>
          );
        })}
      </div>

      {/* ── Grid ─────────────────────────────────────────── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          variants={stagger}
          initial="hidden"
          animate="show"
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.length > 0 ? (
            filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))
          ) : (
            <motion.div
              variants={fadeUp}
              className="col-span-full rounded-2xl border border-steel/40 py-20 text-center"
            >
              <p className="font-mono text-sm text-slate">
                {t("emptyCategory")}
              </p>
              <p className="mt-2 font-mono text-[10px] text-slate/50">
                {t("emptyCategorySub")}
              </p>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
