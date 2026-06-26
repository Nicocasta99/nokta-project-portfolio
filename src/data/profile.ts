/**
 * PERFIL — Información central de Nicolás Castaño.
 * Edita aquí tus datos personales, titulares y enlaces.
 * Todos los datos provienen de tu CV adjunto.
 */

export type ProfileLink = {
  label: string;
  href: string;
  handle: string;
};

export const profile = {
  brand: "NOKTA Project",
  owner: "Nicolás Castaño",
  fullName: "Nicolás Castaño Cardona",

  // Titulares principales
  role: "Ingeniero de Petróleos",
  roles: [
    "Ingeniero de Petróleos",
    "Profesional de Datos",
    "BI Developer",
    "Constructor de soluciones digitales",
  ],
  tagline: "Analítica aplicada a operaciones · BI & Data",

  location: "Bogotá, Colombia",
  email: "nicolascastacardona@gmail.com",
  phone: "+57 314 807 1501",

  // Resumen profesional (basado en el CV)
  summaryShort:
    "Ingeniero de Petróleos con maestría en Ciencia de Datos. Construyo soluciones de datos —BI, automatización y modelos predictivos— que conectan la ingeniería con la analítica para mejorar la toma de decisiones.",

  summaryLong:
    "Ingeniero de Petróleos con formación de maestría en Ciencia de Datos, enfocado en aplicar analítica y herramientas de datos para optimizar procesos en el sector energético. Tengo experiencia en el análisis de variables operativas y de mercado de gas natural, y en el desarrollo de soluciones de datos (BI, automatización y modelos predictivos) orientadas a la toma de decisiones. He trabajado en la integración, procesamiento y visualización de información técnica, creando herramientas que mejoran la oportunidad y la calidad del análisis. Me interesa desarrollar mi carrera en operaciones, producción y análisis técnico, aportando una visión que conecta la ingeniería de petróleos con la analítica de datos.",

  // Stack principal (titular)
  stack: ["Python", "Power BI", "SQL"],

  // Áreas de interés técnico (del CV)
  technicalInterests: [
    "Optimización de producción de pozos",
    "Análisis de datos de perforación",
    "Monitoreo de variables operativas",
    "Analítica aplicada a upstream",
  ],

  // Idiomas
  languages: [
    { name: "Español", level: "Nativo", value: 100 },
    { name: "Inglés", level: "Avanzado (B2)", value: 55 },
  ],

  // Enlaces profesionales
  links: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/nicolascastano99",
      handle: "/in/nicolascastano99",
    },
    {
      label: "GitHub",
      href: "https://github.com/Nicocasta99",
      handle: "@Nicocasta99",
    },
    {
      label: "Email",
      href: "mailto:nicolascastacardona@gmail.com",
      handle: "nicolascastacardona@gmail.com",
    },
  ] satisfies ProfileLink[],

  // Ruta al CV en PDF. Reemplaza el archivo en /public/documents/ con tu CV real.
  cvPath: "/documents/CV-Nicolas-Castano.pdf",
};

export type Profile = typeof profile;
