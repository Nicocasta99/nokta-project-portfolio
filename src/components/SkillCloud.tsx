"use client";

/**
 * SkillCloud
 * Habilidades organizadas por grupos (tarjetas) y una nube de herramientas
 * destacadas. Datos: skills.ts
 */
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { getData } from "@/data";
import type { Locale } from "@/i18n/routing";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export default function SkillCloud() {
  const t = useTranslations("about");
  const { skillGroups, toolbelt } = getData(useLocale() as Locale);

  return (
    <div className="space-y-12">
      {/* Grupos de habilidades */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {skillGroups.map((group) => (
          <motion.div
            key={group.id}
            variants={fadeUp}
            className="panel group p-5 transition-colors hover:border-petrol/50"
          >
            <div className="flex items-start justify-between">
              <h3 className="font-display text-base font-semibold text-bone">
                {group.title}
              </h3>
              <span className="h-1.5 w-1.5 rounded-full bg-petrol/60 transition-colors group-hover:bg-petrol-glow" />
            </div>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-slate">
              {group.caption}
            </p>
            <ul className="mt-4 space-y-1.5">
              {group.items.map((item) => (
                <li key={item} className="text-sm leading-snug text-mist">
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>

      {/* Nube de herramientas */}
      <div>
        <p className="eyebrow mb-4">{t("toolsLabel")}</p>
        <div className="flex flex-wrap gap-2.5">
          {toolbelt.map((tool, i) => (
            <motion.span
              key={tool}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              transition={{ delay: i * 0.02 }}
              className="rounded-full border border-steel bg-trench px-4 py-1.5 text-sm text-bone/80 transition-colors hover:border-petrol/50 hover:text-bone"
            >
              {tool}
            </motion.span>
          ))}
        </div>
      </div>
    </div>
  );
}
