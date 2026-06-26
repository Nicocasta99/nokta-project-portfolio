"use client";

/**
 * IntroLoader — Animación de entrada NOKTA. Rápida (~1.8 s total).
 *
 * Flujo:
 *   0.0 s → logo aparece desde la oscuridad (0.5 s)
 *   0.7 s → texto "NOKTA Project / by Nicolás Castaño" fade-in
 *   1.3 s → pantalla hace fade-out (0.5 s)
 *   1.8 s → componente se desmonta
 *
 * Se muestra UNA VEZ por sesión (sessionStorage).
 * Para desactivar en dev: cambia SHOW_INTRO = false.
 * Para forzar que se muestre de nuevo: sessionStorage.removeItem("nokta_intro_seen")
 */

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

const SESSION_KEY = "nokta_intro_seen";
const SHOW_INTRO  = true; // ← false para desactivar en dev

export default function IntroLoader() {
  const [visible,  setVisible]  = useState(false);
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    if (!SHOW_INTRO) return;
    if (sessionStorage.getItem(SESSION_KEY)) return;

    sessionStorage.setItem(SESSION_KEY, "1");
    setVisible(true);

    const t1 = window.setTimeout(() => setShowText(true), 700);
    const t2 = window.setTimeout(() => setVisible(false),  1300);

    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0D0D0D] select-none"
          aria-hidden="true"
        >
          {/* Halo ambiental aqua */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[40vh] w-[40vh] rounded-full bg-[#0E6B76]/12 blur-[70px]" />
          </div>

          {/* Logo de tentáculos — PNG real NOKTA */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0, y: 8 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image
              src="/images/nokta/nokta-symbol.png"
              alt="NOKTA"
              width={120}
              height={120}
              priority
              className="h-28 w-28 object-contain"
              style={{ filter: "brightness(0) invert(1)" }}
            />
          </motion.div>

          {/* Texto */}
          <AnimatePresence>
            {showText && (
              <motion.div
                key="intro-text"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="mt-8 flex flex-col items-center gap-2"
              >
                <p className="font-display text-[2.2rem] font-extrabold leading-none tracking-tight text-[#F4F1EC]">
                  NOKTA<span className="text-[#FF4D2D]"> Project</span>
                </p>
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.32em] text-[#8C8C8C]">
                  by Nicolás Castaño
                </p>
                {/* Línea naranja */}
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.35, delay: 0.1 }}
                  className="block h-px w-24 origin-center bg-[#FF4D2D]/70"
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Marcas de esquina — naranja */}
          <div className="pointer-events-none absolute inset-5 opacity-20">
            <span className="absolute top-0 left-0 block h-5 w-px bg-[#FF4D2D]" />
            <span className="absolute top-0 left-0 block h-px w-5 bg-[#FF4D2D]" />
            <span className="absolute top-0 right-0 block h-5 w-px bg-[#FF4D2D]" />
            <span className="absolute top-0 right-0 block h-px w-5 bg-[#FF4D2D]" />
            <span className="absolute bottom-0 left-0 block h-5 w-px bg-[#FF4D2D]" />
            <span className="absolute bottom-0 left-0 block h-px w-5 bg-[#FF4D2D]" />
            <span className="absolute bottom-0 right-0 block h-5 w-px bg-[#FF4D2D]" />
            <span className="absolute bottom-0 right-0 block h-px w-5 bg-[#FF4D2D]" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
