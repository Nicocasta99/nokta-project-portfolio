"use client";

/**
 * Navbar — NOKTA Project.
 * Dos filas: marca centrada arriba, menú de navegación centrado abajo.
 * En móvil: marca centrada + hamburger a la derecha.
 */
import { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { primaryNav } from "@/data/navigation";
import { getData } from "@/data";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/motion";

export default function Navbar() {
  const pathname = usePathname();
  const locale = useLocale() as Locale;
  const t = useTranslations("nav");
  const { profile } = getData(locale);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-steel/50 bg-[#0D0D0D]/90 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      {/* ── Fila 1: Marca centrada ────────────────────────── */}
      <div className="relative shell flex h-12 items-center justify-center md:h-14">
        {/* Logo + nombre (siempre centrado) */}
        <Link href="/" className="group flex items-center gap-2 transition-opacity hover:opacity-80">
          <Image
              src="/images/nokta/nokta-symbol.png"
              alt="NOKTA"
              width={28}
              height={28}
              className="object-contain"
              style={{ width: "28px", height: "28px" }}
            />
          <span className="font-display text-sm font-extrabold uppercase tracking-widest text-bone">
            NOKTA Project
          </span>
        </Link>

        {/* Selector de idioma — absoluto a la izquierda en desktop */}
        <div className="absolute left-6 hidden items-center gap-1 md:flex">
          {routing.locales.map((loc) => (
            <Link
              key={loc}
              href={pathname}
              locale={loc}
              aria-label={t("language")}
              className={cn(
                "rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest transition-colors",
                loc === locale
                  ? "border-amber/50 bg-amber/10 text-amber"
                  : "border-steel/50 text-mist hover:border-steel hover:text-bone"
              )}
            >
              {loc}
            </Link>
          ))}
        </div>

        {/* Hamburger — absoluto a la derecha, solo en móvil */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? t("closeMenu") : t("openMenu")}
          aria-expanded={open}
          className="absolute right-6 flex h-9 w-9 items-center justify-center rounded-md border border-steel/60 text-bone transition-colors hover:border-amber/40 md:hidden"
        >
          <div className="space-y-1.5">
            <span className={cn("block h-px w-5 bg-current transition-transform duration-300", open && "translate-y-[6px] rotate-45")} />
            <span className={cn("block h-px w-5 bg-current transition-opacity duration-300", open && "opacity-0")} />
            <span className={cn("block h-px w-5 bg-current transition-transform duration-300", open && "-translate-y-[6px] -rotate-45")} />
          </div>
        </button>
      </div>

      {/* ── Fila 2: Navegación centrada (solo desktop) ────── */}
      <div className="hidden border-t border-steel/20 md:block">
        <ul className="shell flex h-10 items-center justify-center gap-0.5">
          {primaryNav.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest transition-colors",
                    active ? "text-bone" : "text-mist hover:text-bone"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full border border-amber/40 bg-amber/10"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  {t(item.key)}
                </Link>
              </li>
            );
          })}

          {/* CTA separado */}
          <li>
            <Link
              href="/contacto"
              className="ml-3 rounded-full border border-amber/50 bg-amber/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-amber transition-all hover:bg-amber/20 hover:border-amber"
            >
              {t("connect")}
            </Link>
          </li>
        </ul>
      </div>

      {/* ── Panel móvil ──────────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-steel/40 bg-[#0D0D0D]/96 backdrop-blur-xl md:hidden"
          >
            <ul className="shell flex flex-col gap-1 py-5">
              {primaryNav.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "block rounded-lg px-4 py-3 font-mono text-sm uppercase tracking-widest transition-colors",
                        active
                          ? "border border-amber/30 bg-amber/8 text-bone"
                          : "text-mist hover:text-bone hover:bg-steel/20"
                      )}
                    >
                      {t(item.key)}
                    </Link>
                  </li>
                );
              })}

              {/* CTA móvil — naranja */}
              <li className="mt-2">
                <Link
                  href="/contacto"
                  className="block rounded-lg border border-amber/50 bg-amber/10 px-4 py-3 text-center font-mono text-sm uppercase tracking-widest text-amber"
                  onClick={() => setOpen(false)}
                >
                  {t("connect")}
                </Link>
              </li>

              {/* Selector de idioma móvil */}
              <li className="mt-2 flex items-center justify-center gap-2">
                {routing.locales.map((loc) => (
                  <Link
                    key={loc}
                    href={pathname}
                    locale={loc}
                    className={cn(
                      "rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-widest transition-colors",
                      loc === locale
                        ? "border-amber/50 bg-amber/10 text-amber"
                        : "border-steel/50 text-mist"
                    )}
                  >
                    {loc}
                  </Link>
                ))}
              </li>

              <li className="px-4 pt-3 font-mono text-[10px] tracking-widest text-slate/50">
                {profile.email}
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
