"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { stagger, fadeUp, viewportOnce } from "@/lib/motion";

export default function ProjectGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const t = useTranslations("projects");
  const [lightbox, setLightbox] = useState<string | null>(null);

  if (!images.length) return null;

  return (
    <>
      <section className="shell py-8">
        {/* Label */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mb-8 flex items-center gap-3"
        >
          <span className="h-px flex-1 bg-steel/40" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-mist">
            {t("gallery")}
          </span>
          <span className="h-px flex-1 bg-steel/40" />
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className={
            images.length === 1
              ? "grid"
              : images.length === 2
              ? "grid gap-3 sm:grid-cols-2"
              : "grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
          }
        >
          {images.map((src, i) => (
            <motion.div
              key={src + i}
              variants={fadeUp}
              onClick={() => setLightbox(src)}
              className="group relative cursor-zoom-in overflow-hidden rounded-xl border border-steel/50 bg-[#111]"
              style={{
                aspectRatio:
                  i === 0 && images.length > 1 ? "16/9" : "4/3",
              }}
            >
              <Image
                src={src}
                alt={`${title} — imagen ${i + 1}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Hover hint */}
              <div className="pointer-events-none absolute inset-0 flex items-end justify-end p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="rounded-full bg-[#0D0D0D]/70 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-bone/80 backdrop-blur">
                  {t("viewImage")}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── Lightbox ──────────────────────────────────────── */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            key="proj-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[500] flex cursor-zoom-out items-center justify-center bg-[#0D0D0D]/96 p-4 backdrop-blur-md"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-end gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightbox}
                alt=""
                className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain shadow-2xl"
              />
              <button
                onClick={() => setLightbox(null)}
                className="rounded-full border border-steel/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-mist transition-colors hover:border-amber/50 hover:text-bone"
              >
                {t("close")}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
