"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { stagger, fadeUp, cn } from "@/lib/motion";
import type { Project, ProjectFilter } from "@/data/projects";
import { projectCategories } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<ProjectFilter>("Todos");

  const filtered =
    active === "Todos"
      ? projects
      : projects.filter((p) => p.category === active);

  const countFor = (cat: string) =>
    cat === "Todos"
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
                No hay proyectos en esta categoría todavía.
              </p>
              <p className="mt-2 font-mono text-[10px] text-slate/50">
                En construcción · próximamente
              </p>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
