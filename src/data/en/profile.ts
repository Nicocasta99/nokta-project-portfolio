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
    "Automation",
  ],
  tagline: "Data Science · BI · Automation · Applied AI",

  location: "Bogotá, Colombia",
  email: "nicolascastacardona@gmail.com",
  phone: "+57 314 807 1501",

  summaryShort:
    "Data Scientist and Business Intelligence professional with an M.Sc. in Data Science. I build models, dashboards and automation that connect analytics to business decisions.",

  summaryLong:
    "Data Scientist and Business Intelligence professional with an M.Sc. in Data Science and an engineering background. I have experience building Machine Learning and NLP models, executive and operational dashboards in Power BI, and automating data processes with Python and SQL. I've worked with datasets of up to 12 million records, integrating, processing and visualizing information to improve the quality and timeliness of analysis. I'm interested in turning unstructured problems and scattered information into data solutions that are clear, measurable and scalable.",

  summaryEngineeringNote:
    "My background in Petroleum Engineering is still a core part of how I think: it gave me a quantitative, systemic foundation for solving complex problems — but today my career is centered on data, analytics and artificial intelligence.",

  stack: ["Python", "Power BI", "SQL", "Machine Learning"],

  languages: [
    { name: "Spanish", level: "Native", value: 100 },
    { name: "English", level: "Advanced (B2)", value: 55 },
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
