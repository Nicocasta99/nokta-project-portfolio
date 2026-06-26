# NOKTA Project — Portafolio de Nicolás Castaño

Portafolio digital personal construido con **Next.js 14 (App Router) + React + TypeScript + Tailwind CSS + Framer Motion**.
Estética oscura, cinematográfica y minimalista, inspirada en la profundidad marina, la ingeniería y los datos.

Esta es la **Fase 1**: Home, Sobre mí / CV interactivo, Journal, Servicios (NOKTA Studio) y Contacto.
La arquitectura ya está preparada para añadir más adelante **Proyectos**, **Dashboards** y **Energy AI Lab** sin rehacer nada.

---

## 1. Estructura de carpetas

```
nokta-portafolio/
├── public/
│   ├── documents/
│   │   └── CV-Nicolas-Castano.pdf      ← tu CV (ya incluido). Reemplázalo cuando lo actualices.
│   └── images/
│       ├── nokta/        → og.jpg (1200x630) para previews en redes. Ver LEEME.txt
│       ├── journal/      → imágenes de tus entradas del Journal. Ver LEEME.txt
│       └── backgrounds/  → texturas/fondos opcionales. Ver LEEME.txt
├── src/
│   ├── app/                            ← páginas (rutas)
│   │   ├── layout.tsx                  ← layout global, SEO, fuentes, navbar/footer
│   │   ├── globals.css                 ← estilos base + variables de color y fuente
│   │   ├── page.tsx                    ← Home
│   │   ├── icon.svg                    ← favicon de la marca
│   │   ├── sobre-mi/page.tsx           ← CV interactivo
│   │   ├── journal/page.tsx            ← Journal / Lifestyle
│   │   ├── servicios/page.tsx          ← NOKTA Studio
│   │   └── contacto/page.tsx           ← Contacto
│   ├── components/                     ← componentes reutilizables (UI)
│   │   ├── Navbar.tsx        Footer.tsx        Hero.tsx
│   │   ├── AnimatedBackground.tsx      ← fondo animado de "profundidad marina"
│   │   ├── ExperienceTimeline.tsx      EducationBlock.tsx   SkillCloud.tsx
│   │   ├── ServiceCard.tsx   ServicesGrid.tsx
│   │   ├── JournalCard.tsx   JournalGrid.tsx
│   │   ├── ContactForm.tsx   CTASection.tsx   UpcomingSection.tsx
│   │   ├── SectionIntro.tsx  PageHeader.tsx   Reveal.tsx
│   └── data/                           ← ⭐ TODO TU CONTENIDO EDITABLE VIVE AQUÍ
│       ├── profile.ts                  ← nombre, roles, contacto, links, ruta del CV
│       ├── experiences.ts              ← experiencia profesional (timeline)
│       ├── education.ts                ← educación, certificaciones, logros
│       ├── skills.ts                   ← habilidades agrupadas + herramientas
│       ├── services.ts                 ← servicios de NOKTA Studio
│       ├── journal.ts                  ← entradas del Journal
│       └── navigation.ts               ← items del menú (y secciones futuras)
│   └── lib/
│       └── motion.ts                   ← helpers de animación (Framer Motion)
├── package.json   tailwind.config.ts   tsconfig.json   next.config.mjs
└── README.md
```

---

## 2. Requisitos previos

- **Node.js 18.17 o superior** (recomendado 20 LTS). Descárgalo en https://nodejs.org
- Para verificar tu versión:
  ```bash
  node -v
  npm -v
  ```

---

## 3. Instalar dependencias

Abre una terminal **dentro de la carpeta del proyecto** (donde está `package.json`) y ejecuta:

```bash
npm install
```

> En Windows puedes abrir la terminal en la carpeta: clic derecho dentro de la carpeta → "Abrir en Terminal",
> o desde PowerShell: `cd C:\Users\MSI\Desktop\Claude\Proyectos\Portafolio\nokta-portafolio`

---

## 4. Correr el proyecto localmente

```bash
npm run dev
```

Luego abre en tu navegador: **http://localhost:3000**

El sitio se recarga solo cada vez que guardas un archivo. Para detenerlo: `Ctrl + C` en la terminal.

Otros comandos útiles:

```bash
npm run build   # compila la versión de producción (verifica que todo está correcto)
npm run start   # sirve la versión ya compilada (después de build)
npm run lint    # revisa el código con ESLint
```

---

## 5. Subir a GitHub

1. Crea un repositorio vacío en https://github.com/new (por ejemplo `nokta-portafolio`). No marques "Add README".
2. En la terminal, dentro de la carpeta del proyecto:

```bash
git init
git add .
git commit -m "NOKTA Project — Fase 1"
git branch -M main
git remote add origin https://github.com/Nicocasta99/nokta-portafolio.git
git push -u origin main
```

> Reemplaza la URL del `remote` por la de **tu** repositorio.
> El archivo `.gitignore` ya excluye `node_modules`, `.next` y archivos locales.

---

## 6. Desplegar en Vercel

Opción recomendada (desde GitHub):

1. Entra a https://vercel.com e inicia sesión con tu cuenta de GitHub.
2. **Add New → Project** y selecciona tu repositorio `nokta-portafolio`.
3. Vercel detecta Next.js automáticamente. No necesitas cambiar nada.
4. Clic en **Deploy**. En ~1 minuto tendrás una URL pública (ej. `nokta-project.vercel.app`).

Cada vez que hagas `git push`, Vercel vuelve a desplegar solo.

> Cuando tengas tu dominio final, actualiza `metadataBase` en `src/app/layout.tsx`
> (línea con `new URL("https://nokta-project.vercel.app")`) para que el SEO y el Open Graph apunten ahí.

---

## 7. Cómo modificar tu información (lo más importante)

**Nunca necesitas tocar los componentes para cambiar contenido.** Todo vive en `src/data/`:

| Quiero cambiar...                                  | Edita este archivo            |
|----------------------------------------------------|-------------------------------|
| Mi nombre, roles, resumen, correo, teléfono, links | `src/data/profile.ts`         |
| Mi experiencia profesional (timeline)              | `src/data/experiences.ts`     |
| Mi educación, certificaciones y logros             | `src/data/education.ts`       |
| Mis habilidades y herramientas                     | `src/data/skills.ts`          |
| Los servicios de NOKTA Studio                      | `src/data/services.ts`        |
| Las entradas del Journal                           | `src/data/journal.ts`         |
| Los items del menú de navegación                   | `src/data/navigation.ts`      |

Cada archivo es una lista de objetos. Para **añadir** una experiencia nueva, copia un bloque existente,
pégalo y cambia los valores. Para **eliminar**, borra el bloque. Guarda y el sitio se actualiza solo.

Ejemplo (añadir una experiencia en `experiences.ts`):

```ts
{
  role: "Nuevo cargo",
  company: "Nueva empresa",
  period: "ene 2026 – actual",
  current: true,
  summary: "Una línea que resume el rol.",
  achievements: [
    "Logro o responsabilidad 1.",
    "Logro o responsabilidad 2.",
  ],
  tools: ["Power BI", "Python", "SQL"],
},
```

---

## 8. Dónde reemplazar imágenes, CV, correo, links y textos

Todos estos puntos están marcados con comentarios en el código. Resumen rápido:

### CV en PDF
- Archivo: `public/documents/CV-Nicolas-Castano.pdf` (ya está tu CV actual).
- Para actualizarlo: reemplaza ese archivo manteniendo **el mismo nombre**.
- La ruta se controla en `profile.ts` → campo `cvPath`.

### Imagen para redes sociales (Open Graph)
- Coloca una imagen **1200 x 630 px** en `public/images/nokta/og.jpg`.
- Es la que aparece al compartir tu link en WhatsApp, LinkedIn, X, etc.
- Ver instrucciones en `public/images/nokta/LEEME.txt`.

### Imágenes del Journal
- Colócalas en `public/images/journal/` y referencia la ruta en cada entrada de `journal.ts`
  (campo `image`, por ejemplo `"/images/journal/mi-foto.jpg"`).
- Mientras `image` esté en `null`, se muestra un placeholder elegante generado por categoría.
- Las 7 entradas actuales tienen textos **"Pendiente por completar"**: edítalas en `journal.ts`.

### Correo y datos de contacto
- En `src/data/profile.ts`: campos `email`, `phone`, `location` y la lista `links`
  (LinkedIn, GitHub, correo). Cámbialos ahí y se actualizan en todo el sitio.

### Conectar el formulario de contacto (envío real)
- Archivo: `src/components/ContactForm.tsx`.
- Hoy el formulario valida y simula el envío en el frontend.
- Dentro hay un comentario **"PUNTO DE INTEGRACIÓN"** que explica exactamente
  dónde y cómo conectar **Formspree**, **Resend**, **EmailJS** o una **API Route** de Next.js.

### Textos "Pendiente por completar"
- Aparecen sobre todo en `journal.ts`. Es contenido placeholder pensado para que lo reemplaces.
  Busca esa frase en `src/data/` para ubicarlos todos.

---

## Notas de diseño

- **Paleta:** negro carbón, gris profundo, azul petróleo y verde profundo, con un acento cálido sutil.
  Definida en `tailwind.config.ts` (colores `noir`, `abyss`, `petrol`, `forest`, `amber`, `bone`, etc.).
- **Tipografías:** Sora (títulos), Manrope (cuerpo), JetBrains Mono (etiquetas tipo instrumento).
  Se cargan desde Google Fonts en `src/app/layout.tsx`.
- **Fondo animado:** `AnimatedBackground.tsx` dibuja halos, curvas batimétricas y partículas a la deriva.
  Respeta `prefers-reduced-motion` para accesibilidad.
- **Responsive:** probado para desktop, tablet y móvil.

---

## Próximas fases (ya preparadas en la arquitectura)

- **Proyectos** y **Dashboards**: añade una carpeta `src/app/proyectos/` y un `src/data/projects.ts`,
  luego activa el item en `navigation.ts` (`enabled: true`).
- **Energy AI Lab**: mismo patrón. La sección "Lo que viene" en el Home ya anticipa estos espacios.

---

Construido para Nicolás Castaño · NOKTA Project · 2026
