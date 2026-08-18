"use client";

/**
 * EducationBlock
 * Muestra educación formal, certificaciones y logros/reconocimientos.
 * Datos: education.ts
 */
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { getData } from "@/data";
import type { Locale } from "@/i18n/routing";
import { fadeUp, viewportOnce } from "@/lib/motion";

export default function EducationBlock() {
  const t = useTranslations("about");
  const { education, certifications, achievements } = getData(useLocale() as Locale);

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      {/* Educación formal */}
      <div className="space-y-6">
        <p className="eyebrow">{t("formationLabel")}</p>
        {education.map((ed, i) => (
          <motion.article
            key={ed.id}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            transition={{ delay: i * 0.05 }}
            className="panel p-6"
          >
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-display text-lg font-semibold text-bone">
                {ed.degree}
              </h3>
              <span className="font-mono text-xs text-slate">{ed.period}</span>
            </div>
            <p className="mt-1 text-sm text-petrol-glow">{ed.institution}</p>
            {ed.project && (
              <p className="mt-3 text-sm italic leading-relaxed text-mist">
                {t("projectLabel")}: {ed.project}
              </p>
            )}
            <ul className="mt-3 space-y-1.5">
              {ed.highlights.map((h, idx) => (
                <li key={idx} className="flex gap-2.5 text-sm leading-relaxed text-bone/70">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-forest" />
                  {h}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>

      {/* Certificaciones y logros */}
      <div className="space-y-10">
        <div className="space-y-4">
          <p className="eyebrow">{t("certificationsLabel")}</p>
          {certifications.map((c, i) => (
            <motion.div
              key={c.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              transition={{ delay: i * 0.05 }}
              className="border-l border-steel pl-4"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h4 className="text-sm font-semibold text-bone">{c.title}</h4>
                <span className="font-mono text-xs text-slate">{c.year}</span>
              </div>
              <p className="text-xs text-petrol-glow">{c.institution}</p>
              <p className="mt-1 text-xs leading-relaxed text-mist">{c.detail}</p>
            </motion.div>
          ))}
        </div>

        <div className="space-y-4">
          <p className="eyebrow">{t("achievementsLabel")}</p>
          {achievements.map((a, i) => (
            <motion.div
              key={a.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              transition={{ delay: i * 0.05 }}
              className="panel flex gap-4 p-5"
            >
              <span className="font-display text-2xl font-bold text-gradient">
                {a.place.split(" ")[0]}
              </span>
              <div>
                <h4 className="text-sm font-semibold leading-snug text-bone">{a.title}</h4>
                <p className="mt-1 text-xs leading-relaxed text-mist">{a.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
