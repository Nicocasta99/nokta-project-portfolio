"use client";

import { motion } from "framer-motion";
import type { ProjectMetric } from "@/data/projects";
import { stagger, fadeUp, viewportOnce } from "@/lib/motion";

export default function ProjectMetrics({ metrics }: { metrics: ProjectMetric[] }) {
  return (
    <section className="shell py-10">
      {/* Divider */}
      <div className="mb-8 flex items-center gap-3">
        <span className="h-px flex-1 bg-steel/40" />
        <span className="font-mono text-[10px] uppercase tracking-widest text-slate">
          Ficha del proyecto
        </span>
        <span className="h-px flex-1 bg-steel/40" />
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid grid-cols-2 gap-3 md:grid-cols-4"
      >
        {metrics.map((m) => (
          <motion.div
            key={m.label}
            variants={fadeUp}
            className="rounded-xl border border-steel/60 bg-[#111111]/80 p-5 transition-colors hover:border-petrol/30"
          >
            <p className="font-mono text-[10px] uppercase tracking-widest text-petrol-glow">
              {m.label}
            </p>
            <p className="mt-2 text-sm font-medium leading-snug text-bone">
              {m.value}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
