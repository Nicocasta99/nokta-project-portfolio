"use client";

/**
 * LabGrid — Tarjetas de exploración de NOKTA Lab.
 * Contenido en messages/{locale}.json bajo "lab.items".
 */
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const ITEM_KEYS = ["rag", "agents", "llm", "nlp", "cv", "forecasting", "recsys", "energy"] as const;

export default function LabGrid() {
  const t = useTranslations("lab");

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {ITEM_KEYS.map((key, i) => (
        <motion.div
          key={key}
          variants={fadeUp}
          className="panel relative overflow-hidden p-7"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs tracking-widest text-petrol-glow">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="rounded-full border border-steel px-2.5 py-0.5 font-mono text-[10px] uppercase text-slate">
              {t("soon")}
            </span>
          </div>
          <h3 className="mt-6 font-display text-xl font-semibold text-bone">
            {t(`items.${key}.title`)}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-mist">{t(`items.${key}.text`)}</p>

          {/* Barra de progreso decorativa */}
          <div className="mt-6 h-px w-full bg-steel">
            <div className="h-px w-1/4 bg-gradient-to-r from-petrol to-petrol-glow" />
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
