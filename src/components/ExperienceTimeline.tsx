"use client";

/**
 * ExperienceTimeline
 * Línea de tiempo vertical, moderna y visual. Cada item muestra cargo,
 * empresa, periodo, descripción, logros y herramientas. Datos: experiences.ts
 */
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { getData } from "@/data";
import type { Locale } from "@/i18n/routing";
import { fadeUp, viewportOnce } from "@/lib/motion";

export default function ExperienceTimeline() {
  const t = useTranslations("about");
  const { experiences } = getData(useLocale() as Locale);

  return (
    <div className="relative">
      {/* Línea vertical de la "sonda" */}
      <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-petrol/60 via-steel to-transparent md:left-[9px]" />

      <ol className="space-y-12">
        {experiences.map((exp, i) => (
          <motion.li
            key={exp.id}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            transition={{ delay: i * 0.05 }}
            className="relative pl-10 md:pl-14"
          >
            {/* Nodo */}
            <span className="absolute left-0 top-1.5 grid h-4 w-4 place-items-center md:h-5 md:w-5">
              <span className="absolute inset-0 rounded-full border border-petrol/50" />
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  exp.current
                    ? "bg-petrol-glow shadow-[0_0_12px_3px_rgba(63,163,181,0.6)]"
                    : "bg-mist"
                }`}
              />
            </span>

            <div className="panel p-6 md:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-display text-xl font-semibold text-bone">
                    {exp.role}
                  </h3>
                  <p className="mt-0.5 text-sm text-petrol-glow">{exp.company}</p>
                </div>
                <span className="flex items-center gap-2 font-mono text-xs text-slate">
                  {exp.current && (
                    <span className="rounded-full border border-petrol/50 bg-petrol-deep/30 px-2 py-0.5 text-[10px] uppercase text-petrol-glow">
                      {t("current")}
                    </span>
                  )}
                  {exp.period}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-mist">{exp.summary}</p>

              <ul className="mt-4 space-y-2">
                {exp.achievements.map((a, idx) => (
                  <li key={idx} className="flex gap-3 text-sm leading-relaxed text-bone/75">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-forest" />
                    {a}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {exp.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-steel bg-trench px-3 py-1 font-mono text-[11px] text-mist"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
