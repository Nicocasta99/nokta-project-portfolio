"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import type { JournalEntry } from "@/data";
import { fadeUp, cn } from "@/lib/motion";

const categoryTint: Record<string, string> = {
  Lifestyle:     "from-petrol-deep/35 to-noir",
  Música:        "from-[#0A2820]/50 to-noir",
  Music:         "from-[#0A2820]/50 to-noir",
  Fotografía:    "from-petrol/15 to-noir",
  Photography:   "from-petrol/15 to-noir",
  Viajes:        "from-petrol-deep/25 to-[#0A2820]/30",
  Travel:        "from-petrol-deep/25 to-[#0A2820]/30",
  Entrenamiento: "from-[#FF4D2D]/8 to-noir",
  Training:      "from-[#FF4D2D]/8 to-noir",
  Reflexiones:   "from-steel/35 to-noir",
  Reflections:   "from-steel/35 to-noir",
  Experiencias:  "from-[#164D44]/20 to-noir",
  Experiences:   "from-[#164D44]/20 to-noir",
};

export default function JournalCard({
  entry,
  className,
}: {
  entry: JournalEntry;
  className?: string;
}) {
  const t = useTranslations("journal");
  const [lightbox, setLightbox] = useState(false);
  const tint = categoryTint[entry.category] ?? "from-steel/35 to-noir";

  return (
    <>
      <motion.article
        variants={fadeUp}
        className={cn(
          "group flex flex-col overflow-hidden rounded-2xl border border-steel/60 bg-[#1F1F1F]/90 transition-all duration-500",
          "hover:border-petrol/40 hover:shadow-[0_0_30px_-6px_rgba(14,107,118,0.25)]",
          entry.featured ? "md:col-span-2" : "",
          className
        )}
      >
        {/* ── Imagen clicable ───────────────────────────── */}
        <div
          className={cn(
            "relative w-full overflow-hidden",
            entry.image ? "cursor-zoom-in" : "",
            entry.featured ? "aspect-[16/9]" : "aspect-[4/3]"
          )}
          onClick={() => entry.image && setLightbox(true)}
        >
          {entry.image ? (
            <>
              <Image
                src={entry.image}
                alt={entry.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Hint de zoom — aparece al hacer hover */}
              <div className="pointer-events-none absolute inset-0 flex items-end justify-end p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="rounded-full bg-[#0D0D0D]/70 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-bone/80 backdrop-blur">
                  {t("openImage")}
                </span>
              </div>
            </>
          ) : (
            <div className={cn("h-full w-full bg-gradient-to-br", tint)}>
              <div className="flex h-full items-center justify-center">
                <span className="font-mono text-[10px] uppercase tracking-widest text-bone/25">
                  {t("imagePending")}
                </span>
              </div>
            </div>
          )}

          {/* Sombra suave en la parte inferior de la imagen */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#1F1F1F] to-transparent" />
        </div>

        {/* ── Texto — siempre visible, debajo de la imagen ── */}
        <div className="flex flex-1 flex-col gap-2.5 p-5">
          <div className="flex items-center gap-2.5">
            <span className="rounded-full border border-petrol/35 bg-[#0D0D0D]/70 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-petrol-glow">
              {entry.category}
            </span>
            <span className="font-mono text-[10px] text-slate">{entry.date}</span>
          </div>

          <h3 className="font-display text-lg font-semibold leading-snug text-bone">
            {entry.title}
          </h3>

          <p className="text-sm leading-relaxed text-mist/80">
            {entry.excerpt}
          </p>

          {/* Acento naranja — crece al hover */}
          <span className="mt-auto block h-px w-0 bg-amber/60 pt-1 transition-all duration-500 group-hover:w-10" />
        </div>
      </motion.article>

      {/* ── Lightbox ──────────────────────────────────────── */}
      <AnimatePresence>
        {lightbox && entry.image && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[500] flex cursor-zoom-out items-center justify-center bg-[#0D0D0D]/96 p-4 backdrop-blur-md"
            onClick={() => setLightbox(false)}
          >
            <motion.figure
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-start gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={entry.image}
                alt={entry.title}
                className="max-h-[82vh] max-w-[90vw] rounded-xl object-contain shadow-2xl"
              />
              <figcaption className="flex w-full items-center justify-between px-1">
                <div className="flex flex-col gap-0.5">
                  <span className="font-display text-sm font-semibold text-bone">
                    {entry.title}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-petrol-glow">
                    {entry.category} · {entry.date}
                  </span>
                </div>
                <button
                  onClick={() => setLightbox(false)}
                  className="rounded-full border border-steel/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-mist transition-colors hover:border-amber/50 hover:text-bone"
                >
                  {t("close")}
                </button>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
