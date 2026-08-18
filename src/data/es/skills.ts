import type { SkillGroup } from "../types";

export const skillGroups: SkillGroup[] = [
  {
    id: "data-science-ml",
    title: "Data Science & Machine Learning",
    caption: "Modelos supervisados, NLP y deep learning",
    items: ["Python (pandas, NumPy)", "scikit-learn", "TensorFlow / Keras", "Classification", "Regression", "Clustering", "NLP (TF-IDF, similitud textual)", "XGBoost / LightGBM", "KNN", "CNN + transfer learning"],
  },
  {
    id: "business-intelligence",
    title: "Business Intelligence",
    caption: "Modelado y storytelling para decisiones",
    items: ["Power BI", "Power Query", "DAX", "DAX Studio", "Modelado de datos", "KPIs", "Executive Dashboards", "Operational Dashboards", "Data Storytelling", "GeoJSON / visualización geoespacial"],
  },
  {
    id: "data-engineering-automation",
    title: "Data Engineering & Automation",
    caption: "Ingeniería de datos y procesos",
    items: ["SQL Server", "PostgreSQL", "Python ETL", "APIs REST", "Web Scraping", "JSON / CSV / XLS", "Scheduling", "Power Automate", "Data Quality", "Normalización"],
  },
  {
    id: "data-products-ai",
    title: "Data Products & AI",
    caption: "Prototipos, despliegue e IA aplicada",
    items: ["Flask", "Streamlit", "Next.js", "AWS", "Git / GitHub", "LLMs", "Claude", "Prompt Engineering", "AI-assisted workflows", "Prototyping"],
  },
  {
    id: "business-communication",
    title: "Business & Communication",
    caption: "Negocio, stakeholders y producto",
    items: ["Stakeholder Management", "Requirements Discovery", "Business Analysis", "KPI Definition", "Executive Communication", "Documentación", "Backlog / Product Definition"],
  },
  {
    id: "engineering-energy",
    title: "Engineering & Energy Domain Knowledge",
    caption: "Ingeniería de petróleos aplicada",
    items: ["Petroleum Engineering", "Natural Gas Markets", "Energy Analytics", "Upstream Data", "Análisis técnico-económico"],
  },
];

/** Herramientas destacadas para una nube/lista rápida. */
export const toolbelt: string[] = [
  "Python",
  "Power BI",
  "SQL Server",
  "PostgreSQL",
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
  "Next.js",
  "AWS",
  "Git / GitHub",
  "LLMs / Claude",
];
