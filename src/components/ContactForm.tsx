"use client";

/**
 * ContactForm — Formulario de contacto NOKTA.
 * Inputs oscuros carbón, focus aqua, botón de envío naranja NOKTA.
 *
 * ───────────────────────────────────────────────────────────────────────────
 * Para conectar el envío real, reemplaza el bloque "PUNTO DE INTEGRACIÓN":
 *
 * A) FORMSPREE (sin backend):
 *      const res = await fetch("https://formspree.io/f/TU_ID", {
 *        method: "POST",
 *        headers: { "Content-Type": "application/json", Accept: "application/json" },
 *        body: JSON.stringify(form),
 *      });
 *      if (!res.ok) throw new Error("Error al enviar");
 *
 * B) API ROUTE + RESEND:
 *      await fetch("/api/contact", { method: "POST", body: JSON.stringify(form) })
 * ───────────────────────────────────────────────────────────────────────────
 */
import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

type FormState = { name: string; email: string; subject: string; message: string };
type Status    = "idle" | "sending" | "success" | "error";

const EMPTY: FormState = { name: "", email: "", subject: "", message: "" };

export default function ContactForm() {
  const t = useTranslations("contact.form");
  const [form,   setForm]   = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<Status>("idle");

  function validate(values: FormState): Partial<FormState> {
    const next: Partial<FormState> = {};
    if (!values.name.trim())    next.name    = t("errors.name");
    if (!values.email.trim())   next.email   = t("errors.email");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      next.email = t("errors.emailInvalid");
    if (!values.subject.trim()) next.subject = t("errors.subject");
    if (!values.message.trim()) next.message = t("errors.message");
    else if (values.message.trim().length < 10)
      next.message = t("errors.messageShort");
    return next;
  }

  function update(field: keyof FormState, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(form),
      });
      if (!res.ok) throw new Error("server error");
      setStatus("success");
      setForm(EMPTY);
    } catch {
      setStatus("error");
    }
  }

  const fields: Array<{ key: keyof FormState; label: string; type?: string; full?: boolean }> = [
    { key: "name",    label: t("name") },
    { key: "email",   label: t("email"), type: "email" },
    { key: "subject", label: t("subject"), full: true },
  ];

  /* Clases base para inputs y textarea */
  const inputBase =
    "mt-2 w-full rounded-xl border border-steel/60 bg-[#111111] px-4 py-3 text-sm text-bone outline-none " +
    "placeholder:text-slate/50 transition-all duration-200 " +
    "focus:border-petrol focus:ring-1 focus:ring-petrol/35 focus:bg-[#0D0D0D] " +
    "hover:border-steel";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-steel/50 bg-[#1F1F1F]/90 p-6 md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.key} className={f.full ? "sm:col-span-2" : ""}>
            <label
              htmlFor={f.key}
              className="font-mono text-[11px] uppercase tracking-wider text-mist"
            >
              {f.label}
            </label>
            <input
              id={f.key}
              type={f.type ?? "text"}
              value={form[f.key]}
              onChange={(e) => update(f.key, e.target.value)}
              className={inputBase}
              aria-invalid={Boolean(errors[f.key])}
              aria-describedby={errors[f.key] ? `${f.key}-error` : undefined}
            />
            {errors[f.key] && (
              <p id={`${f.key}-error`} className="mt-1.5 text-xs text-amber/90">
                {errors[f.key]}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Mensaje */}
      <div>
        <label
          htmlFor="message"
          className="font-mono text-[11px] uppercase tracking-wider text-mist"
        >
          {t("message")}
        </label>
        <textarea
          id="message"
          rows={5}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          className={`${inputBase} resize-none`}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <p id="message-error" className="mt-1.5 text-xs text-amber/90">
            {errors.message}
          </p>
        )}
      </div>

      {/* Acciones */}
      <div className="flex flex-wrap items-center gap-4 pt-1">
        {/* Botón — naranja NOKTA */}
        <button
          type="submit"
          disabled={status === "sending"}
          className="group relative overflow-hidden rounded-full bg-amber px-7 py-3 text-sm font-semibold text-[#0D0D0D] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(255,77,45,0.35)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "sending" ? t("sending") : t("send")}
          <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
            →
          </span>
        </button>

        {/* Feedback */}
        {status === "success" && (
          <motion.p
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-sm text-petrol-glow"
          >
            {t("success")}
          </motion.p>
        )}
        {status === "error" && (
          <p className="text-sm text-amber/90">{t("error")}</p>
        )}
      </div>
    </form>
  );
}
