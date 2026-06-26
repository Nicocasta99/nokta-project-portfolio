/**
 * EDUCACIÓN, CERTIFICACIONES Y LOGROS.
 * Edita o añade títulos, diplomados y reconocimientos aquí.
 */

export type Education = {
  id: string;
  degree: string;
  institution: string;
  period: string;
  project?: string;
  highlights: string[];
};

export type Certification = {
  title: string;
  institution: string;
  year: string;
  detail: string;
};

export type Achievement = {
  place: string;
  title: string;
  detail: string;
};

export const education: Education[] = [
  {
    id: "msc-data-science",
    degree: "M.Sc. en Ciencia de Datos",
    institution: "Pontificia Universidad Javeriana",
    period: "2023 — 2025",
    project:
      "Modelo de clasificación de suelo urbano recreativo basado en deep learning usando imágenes satelitales.",
    highlights: [
      "Desarrollé un modelo de análisis de datos espaciales para clasificar patrones en imágenes de alta resolución.",
      "Implementé procesos de preparación, estructuración y análisis con metodologías reproducibles y validación de resultados.",
      "Construí una herramienta funcional para la visualización e interpretación de resultados en contextos aplicados.",
    ],
  },
  {
    id: "petroleum-engineering",
    degree: "Ingeniero de Petróleos",
    institution: "Universidad Industrial de Santander",
    period: "2015 — 2021",
    project:
      "Microservicio para predecir la ROP (velocidad de penetración) en una formación dura/abrasiva.",
    highlights: [
      "Construí un sistema de predicción de ROP de extremo a extremo: desde exploración y preparación de datos de perforación hasta entrenamiento y comparación de modelos de ML.",
      "Entrené y comparé modelos (XGBoost, LightGBM, KNN) seleccionando el mejor por RMSE y R².",
      "Desplegué la solución como microservicio web para apoyar decisiones operativas en tiempo casi real.",
    ],
  },
];

export const certifications: Certification[] = [
  {
    title: "Diplomado en Business Intelligence con Power BI",
    institution: "Universidad EAFIT",
    year: "2023",
    detail: "Modelado de datos, DAX, Power Query, publicación y gobierno en Power BI Service.",
  },
  {
    title: "Diplomado en Analítica de Datos",
    institution: "Pontificia Universidad Javeriana",
    year: "2023",
    detail: "Estadística aplicada, ETL, visualización e introducción a ML para casos de negocio.",
  },
  {
    title: "Análisis de Negocios para Ciencia de Datos",
    institution: "Platzi",
    year: "2022",
    detail: "Estructuración de problemas analíticos, métricas de impacto y storytelling con stakeholders.",
  },
];

export const achievements: Achievement[] = [
  {
    place: "1.º puesto",
    title: "Concurso de pósters — VI Simposio en Investigación de Hidrocarburos (UIS, 2021)",
    detail: "Proyecto aplicado de pregrado sobre un microservicio para predicción de ROP con ML.",
  },
  {
    place: "2.º puesto",
    title: "SPETC Paper Contest (SPE, 2021)",
    detail: "Reconocimiento por los resultados del proyecto de predicción de ROP y su despliegue como herramienta web.",
  },
];
