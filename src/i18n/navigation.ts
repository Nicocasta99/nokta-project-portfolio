/**
 * Helpers de navegación conscientes del locale (Link, useRouter, usePathname,
 * redirect). Úsalos en vez de los de "next/navigation" / "next/link" en
 * cualquier componente que enlace a rutas internas del sitio.
 */
import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
