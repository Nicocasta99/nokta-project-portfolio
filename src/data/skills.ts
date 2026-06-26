/**
 * HABILIDADES TÉCNICAS Y HERRAMIENTAS.
 * Organizadas en grupos. Para añadir una skill, edita el array "items"
 * del grupo correspondiente, o crea un nuevo grupo.
 */

export type SkillGroup = {
  id: string;
  title: string;
  caption: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "data-bi",
    title: "Data & BI",
    caption: "Modelado y análisis para decisiones",
    items: ["Power BI", "DAX", "DAX Studio", "Power Query", "Modelado de datos", "Excel avanzado / Power Pivot", "Storytelling con datos"],
  },
  {
    id: "programming",
    title: "Programming",
    caption: "Lenguajes y análisis de datos",
    items: ["Python (pandas, NumPy)", "R / RMarkdown", "SQL (SQL Server)", "JavaScript"],
  },
  {
    id: "automation",
    title: "Automation",
    caption: "Ingeniería de datos y procesos",
    items: ["ETL con Python", "Web scraping (requests / bs4)", "APIs REST", "Normalización y limpieza", "Scheduling de tareas", "Power Automate", "JSON / CSV / XLS"],
  },
  {
    id: "ai-ml",
    title: "AI / Machine Learning",
    caption: "Modelos supervisados y deep learning",
    items: ["scikit-learn", "XGBoost / LightGBM / KNN", "TensorFlow / Keras", "PyCaret", "CNN + transfer learning", "Clustering (K-means)", "NLP básico (TF-IDF, Levenshtein)"],
  },
  {
    id: "engineering",
    title: "Engineering",
    caption: "Ingeniería de petróleos aplicada",
    items: ["Optimización de producción", "Análisis de perforación", "Predicción de ROP", "Variables operativas upstream", "Análisis técnico-económico"],
  },
  {
    id: "visualization",
    title: "Visualization",
    caption: "Visualización y GIS ligero",
    items: ["Power BI (mapas GeoJSON)", "Dashboards operativos", "Streamlit", "Análisis georreferenciado"],
  },
  {
    id: "apps-deploy",
    title: "Apps & Deploy",
    caption: "Prototipos y despliegue",
    items: ["Flask", "Streamlit", "Heroku", "Git / GitHub", "Control de versiones", "Microservicios web"],
  },
  {
    id: "business",
    title: "Business & Strategy",
    caption: "Negocio y stakeholders",
    items: ["Estructuración de problemas analíticos", "Métricas de impacto", "Levantamiento de requerimientos", "Diseño de producto de datos", "Comunicación con dirección"],
  },
];

/** Herramientas destacadas para una nube/lista rápida. */
export const toolbelt: string[] = [
  "Python",
  "Power BI",
  "SQL Server",
  "DAX",
  "pandas",
  "scikit-learn",
  "TensorFlow",
  "Keras",
  "XGBoost",
  "LightGBM",
  "Power Query",
  "Power Automate",
  "Flask",
  "Streamlit",
  "Git / GitHub",
  "Heroku",
  "R",
  "API REST",
];
