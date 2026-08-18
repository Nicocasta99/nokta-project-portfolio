"use client";

/**
 * JournalGrid
 * Grid editorial del Journal con filtros por categoría. Datos: journal.ts
 */
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import JournalCard from "@/components/JournalCard";
import { getData } from "@/data";
import type { Locale } from "@/i18n/routing";
import { stagger } from "@/lib/motion";
import { cn } from "@/lib/motion";

export default function JournalGrid() {
  const t = useTranslations("journal");
  const { journalEntries, journalCategories } = getData(useLocale() as Locale);
  const allLabel = t("filterAll");
  const [filter, setFilter] = useState<string>(allLabel);

  const filtered = useMemo(() => {
    if (filter === allLabel) return journalEntries;
    return journalEntries.filter((e) => e.category === filter);
  }, [filter, allLabel, journalEntries]);

  const filters: string[] = [allLabel, ...journalCategories];

  return (
    <div>
      {/* Filtros */}
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors",
              filter === f
                ? "border-petrol bg-petrol-deep/40 text-bone"
                : "border-steel text-mist hover:border-petrol/50 hover:text-bone"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div
        key={filter}
        variants={stagger}
        initial="hidden"
        animate="show"
        className="mt-10 grid auto-rows-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((entry) => (
          <JournalCard key={entry.id} entry={entry} />
        ))}
      </motion.div>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-sm text-mist">
          {t("emptyCategory")}
        </p>
      )}
    </div>
  );
}
