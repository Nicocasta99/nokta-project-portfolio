import type { Education, Certification, Achievement } from "../types";

export const education: Education[] = [
  {
    id: "msc-data-science",
    degree: "M.Sc. in Data Science",
    institution: "Pontificia Universidad Javeriana",
    period: "2023 — 2025",
    project:
      "Deep-learning classification model for recreational urban land using satellite imagery.",
    highlights: [
      "Developed a spatial data analysis model to classify patterns in high-resolution imagery.",
      "Implemented data preparation, structuring and analysis processes with reproducible methodologies and result validation.",
      "Built a functional tool for visualizing and interpreting results in applied contexts.",
    ],
  },
  {
    id: "petroleum-engineering",
    degree: "Petroleum Engineer",
    institution: "Universidad Industrial de Santander",
    period: "2015 — 2021",
    project:
      "Microservice to predict ROP (rate of penetration) in a hard/abrasive rock formation.",
    highlights: [
      "Built an end-to-end ROP prediction system: from data exploration and preparation to training and comparing ML models.",
      "Trained and compared models (XGBoost, LightGBM, KNN), selecting the best by RMSE and R².",
      "Deployed the solution as a web microservice to support near-real-time operational decisions.",
    ],
  },
];

export const certifications: Certification[] = [
  {
    title: "Business Intelligence with Power BI Program",
    institution: "Universidad EAFIT",
    year: "2023",
    detail: "Data modeling, DAX, Power Query, publishing and governance in Power BI Service.",
  },
  {
    title: "Data Analytics Program",
    institution: "Pontificia Universidad Javeriana",
    year: "2023",
    detail: "Applied statistics, ETL, visualization and an introduction to ML for business cases.",
  },
  {
    title: "Business Analysis for Data Science",
    institution: "Platzi",
    year: "2022",
    detail: "Structuring analytical problems, impact metrics and storytelling with stakeholders.",
  },
];

export const achievements: Achievement[] = [
  {
    place: "1st place",
    title: "Poster contest — VI Hydrocarbons Research Symposium (UIS, 2021)",
    detail: "Undergraduate applied project on an ML-based ROP prediction microservice.",
  },
  {
    place: "2nd place",
    title: "SPETC Paper Contest (SPE, 2021)",
    detail: "Recognition for the results of the ROP prediction project and its deployment as a web tool.",
  },
];
