import type { Profile } from "../types";

export const profile: Profile = {
  brand: "NOKTA Project",
  owner: "Nicolás Castaño",
  fullName: "Nicolás Castaño Cardona",

  role: "Data Scientist",
  roles: [
    "Data Scientist",
    "Business Intelligence",
    "Data Products",
    "Automatización",
  ],
  tagline: "Data Science · BI · Automatización · IA aplicada",

  location: "Bogotá, Colombia",
  email: "nicolascastacardona@gmail.com",
  phone: "+57 314 807 1501",

  summaryShort:
    "Data Scientist y profesional de Business Intelligence con M.Sc. en Ciencia de Datos. Construyo modelos, dashboards y automatización que conectan analítica con decisiones de negocio.",

  summaryLong:
    "Data Scientist y profesional de Business Intelligence con M.Sc. en Ciencia de Datos y background en ingeniería. Tengo experiencia desarrollando modelos de Machine Learning y NLP, dashboards ejecutivos y operacionales en Power BI, y automatizando procesos de datos con Python y SQL. He trabajado con bases de hasta 12 millones de registros, integrando, procesando y visualizando información para mejorar la calidad y oportunidad del análisis. Me interesa transformar problemas poco estructurados e información dispersa en soluciones de datos claras, medibles y escalables.",

  summaryEngineeringNote:
    "Mi formación en Ingeniería de Petróleos sigue siendo parte importante de mi forma de pensar: me dio una base cuantitativa, sistémica y orientada a resolver problemas complejos, pero hoy mi carrera está centrada principalmente en datos, analítica e inteligencia artificial.",

  stack: ["Python", "Power BI", "SQL", "Machine Learning"],

  languages: [
    { name: "Español", level: "Nativo", value: 100 },
    { name: "Inglés", level: "Avanzado (B2)", value: 55 },
  ],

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
  ],

  cvPath: "/documents/CV-Nicolas-Castano.pdf",
};
