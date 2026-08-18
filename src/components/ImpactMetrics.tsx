"use client";

/**
 * ImpactMetrics — Bloque de resultados cuantitativos, justo debajo del Hero.
 * Datos fijos definidos en messages/{locale}.json bajo "metrics".
 */
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const KEYS = ["records", "people", "reduction", "automation"] as const;

export default function ImpactMetrics() {
  const t = useTranslations("metrics");

  return (
    <section className="shell py-16">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        <span className="eyebrow inline-flex items-center gap-2">
          <span className="h-px w-6 bg-petrol-glow/60" />
          {t("eyebrow")}
        </span>
      </motion.div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-steel bg-steel sm:grid-cols-2 lg:grid-cols-4"
      >
        {KEYS.map((key) => (
          <motion.div key={key} variants={fadeUp} className="bg-trench p-6 md:p-8">
            <p className="font-display text-3xl font-extrabold text-gradient md:text-4xl">
              {t(`${key}.value`)}
            </p>
            <p className="mt-2 text-sm leading-snug text-bone/70">
              {t(`${key}.label`)}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
