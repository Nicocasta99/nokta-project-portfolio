/**
 * Footer — NOKTA Project.
 * Símbolo de tentáculos como detalle de marca + paleta NOKTA.
 */
import Image from "next/image";
import { getTranslations, getLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getData } from "@/data";
import type { Locale } from "@/i18n/routing";
import { primaryNav } from "@/data/navigation";

export default async function Footer() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("footer");
  const tNav = await getTranslations("nav");
  const { profile } = getData(locale);
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-steel/50 bg-[#111111]/60">
      {/* Hairline superior con glow aqua muy sutil */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-petrol/40 to-transparent" />

      <div className="shell grid gap-12 py-16 md:grid-cols-[1.6fr_1fr_1fr]">

        {/* ── Marca ─────────────────────────────────────────── */}
        <div>
          <div className="flex items-center gap-3">
            {/* Símbolo tentáculos pequeño */}
            <Image
              src="/images/nokta/nokta-symbol.png"
              alt="NOKTA"
              width={32}
              height={32}
              className="object-contain"
              style={{ width: "32px", height: "32px" }}
            />
            <span className="font-display text-sm font-extrabold uppercase tracking-widest text-bone">
              NOKTA Project
            </span>
          </div>

          <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist">
            by {profile.owner} — {t("role")}. {profile.location}.
          </p>
          <p className="mt-1 max-w-sm text-sm leading-relaxed text-mist/80">
            {t("description")}
          </p>

          {/* Slogan micro */}
          <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.3em] text-petrol/60">
            {t("slogan")}
          </p>

          {/* Acento naranja como línea de firma */}
          <span className="mt-4 block h-px w-14 bg-amber/50" />
        </div>

        {/* ── Navegación ────────────────────────────────────── */}
        <nav>
          <p className="eyebrow">{t("navLabel")}</p>
          <ul className="mt-5 space-y-3">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-mist transition-colors hover:text-bone hover:text-petrol-glow"
                >
                  {tNav(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* ── Conecta ───────────────────────────────────────── */}
        <div>
          <p className="eyebrow">{t("connectLabel")}</p>
          <ul className="mt-5 space-y-3">
            {profile.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex items-center justify-between border-b border-steel/30 pb-3 text-sm text-mist transition-colors hover:text-bone hover:border-petrol/30"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-slate/60 transition-colors group-hover:text-petrol-glow">
                    {link.handle} ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── Copyright ─────────────────────────────────────── */}
      <div className="shell flex flex-col gap-2 border-t border-steel/30 py-6 text-xs text-slate sm:flex-row sm:items-center sm:justify-between">
        <span>
          © {year} NOKTA Project · {profile.fullName}
        </span>
        <span className="font-mono text-[10px] tracking-widest text-slate/50">
          {t("builtWith")}
        </span>
      </div>
    </footer>
  );
}
