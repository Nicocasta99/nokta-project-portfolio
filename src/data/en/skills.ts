import type { SkillGroup } from "../types";

export const skillGroups: SkillGroup[] = [
  {
    id: "data-science-ml",
    title: "Data Science & Machine Learning",
    caption: "Supervised models, NLP and deep learning",
    items: ["Python (pandas, NumPy)", "scikit-learn", "TensorFlow / Keras", "Classification", "Regression", "Clustering", "NLP (TF-IDF, text similarity)", "XGBoost / LightGBM", "KNN", "CNN + transfer learning"],
  },
  {
    id: "business-intelligence",
    title: "Business Intelligence",
    caption: "Modeling and storytelling for decisions",
    items: ["Power BI", "Power Query", "DAX", "DAX Studio", "Data Modeling", "KPIs", "Executive Dashboards", "Operational Dashboards", "Data Storytelling", "GeoJSON / geospatial visualization"],
  },
  {
    id: "data-engineering-automation",
    title: "Data Engineering & Automation",
    caption: "Data pipelines and process engineering",
    items: ["SQL Server", "PostgreSQL", "Python ETL", "REST APIs", "Web Scraping", "JSON / CSV / XLS", "Scheduling", "Power Automate", "Data Quality", "Normalization"],
  },
  {
    id: "data-products-ai",
    title: "Data Products & AI",
    caption: "Prototyping, deployment and applied AI",
    items: ["Flask", "Streamlit", "Next.js", "AWS", "Git / GitHub", "LLMs", "Claude", "Prompt Engineering", "AI-assisted workflows", "Prototyping"],
  },
  {
    id: "business-communication",
    title: "Business & Communication",
    caption: "Business, stakeholders and product",
    items: ["Stakeholder Management", "Requirements Discovery", "Business Analysis", "KPI Definition", "Executive Communication", "Documentation", "Backlog / Product Definition"],
  },
  {
    id: "engineering-energy",
    title: "Engineering & Energy Domain Knowledge",
    caption: "Applied petroleum engineering",
    items: ["Petroleum Engineering", "Natural Gas Markets", "Energy Analytics", "Upstream Data", "Technical-economic analysis"],
  },
];

/** Featured tools for a quick cloud/list. */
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
