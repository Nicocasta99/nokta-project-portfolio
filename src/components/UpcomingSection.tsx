"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const upcoming = [
  {
    code: "LAB",
    title: "Energy AI Lab",
    text: "Modelos de IA aplicados al sector energético: predicción, optimización y análisis avanzado.",
  },
];

export default function UpcomingSection() {
  return (
    <section className="shell py-24">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="flex items-end justify-between gap-4"
      >
        <div>
          <span className="eyebrow">En construcción</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-bone md:text-4xl">
            Lo que viene
          </h2>
        </div>
        <span className="hidden font-mono text-xs text-slate sm:block">
          {"// próxima fase"}
        </span>
      </motion.div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mt-10 grid gap-4 md:grid-cols-1 max-w-lg"
      >
        {upcoming.map((item) => (
          <motion.div
            key={item.code}
            variants={fadeUp}
            className="panel relative overflow-hidden p-7"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs tracking-widest text-petrol-glow">
                {item.code}
              </span>
              <span className="rounded-full border border-steel px-2.5 py-0.5 font-mono text-[10px] uppercase text-slate">
                Pronto
              </span>
            </div>
            <h3 className="mt-6 font-display text-xl font-semibold text-bone">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-mist">{item.text}</p>

            {/* Barra de progreso decorativa */}
            <div className="mt-6 h-px w-full bg-steel">
              <div className="h-px w-1/4 bg-gradient-to-r from-petrol to-petrol-glow" />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
