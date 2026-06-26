/**
 * Footer — NOKTA Project.
 * Símbolo de tentáculos como detalle de marca + paleta NOKTA.
 */
import Link from "next/link";
import Image from "next/image";
import { profile } from "@/data/profile";
import { primaryNav, upcomingNav } from "@/data/navigation";

export default function Footer() {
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
            by {profile.owner}. {profile.role}, profesional de datos y
            constructor de soluciones digitales. {profile.location}.
          </p>

          {/* Slogan micro */}
          <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.3em] text-petrol/60">
            Presencia · Profundidad · Precisión
          </p>

          {/* Acento naranja como línea de firma */}
          <span className="mt-4 block h-px w-14 bg-amber/50" />
        </div>

        {/* ── Navegación ────────────────────────────────────── */}
        <nav>
          <p className="eyebrow">Navegación</p>
          <ul className="mt-5 space-y-3">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-mist transition-colors hover:text-bone hover:text-petrol-glow"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {upcomingNav.map((item) => (
              <li key={item.href} className="flex items-center gap-2 text-sm text-slate/60">
                <span>{item.label}</span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-petrol/40">· pronto</span>
              </li>
            ))}
          </ul>
        </nav>

        {/* ── Conecta ───────────────────────────────────────── */}
        <div>
          <p className="eyebrow">Conecta</p>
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
          Diseñado y construido con Next.js
        </span>
      </div>
    </footer>
  );
}
