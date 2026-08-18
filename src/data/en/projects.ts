import type { Project } from "../types";

export const projects: Project[] = [
  {
    id: "airline-training-dashboard",
    slug: "dashboard-entrenamiento-aerolinea",
    title: "Operational Training Dashboard for an International Airline",
    category: "Business Intelligence",
    year: 2026,
    status: "Live",
    featured: true,
    confidentiality: "Sensitive information anonymized",
    shortDescription:
      "Dashboard built to centralize, structure and monitor new-employee training progress at an international airline.",
    description:
      "Business Intelligence system built in Power BI to turn scattered operational-training information into a visual, automated tool for decision-making.",
    context:
      "New-employee training at the airline involved multiple areas, owners, instructors, training modules, sites and progress states. Information was being collected, but it lived across different sources and wasn't fully structured or automated enough to give a clear view of the process.",
    problem:
      "The main problem was the lack of a centralized, reliable structure to analyze the training operation. The information existed, but it was organized inefficiently, making it hard to track real training progress, consolidate data, evaluate compliance and make timely decisions.",
    solution:
      "A Power BI dashboard was built to visualize and analyze the state of operational training from a single interface. It integrates information from different owners and data sources, tracking employees in training, per-person progress, module compliance, instructors involved, completed and pending trainings, daily progress percentage and performance by location.",
    process:
      "The data model was structured first, to organize information collected by the different areas involved. The goal was to keep data entry simple for the users feeding the system, while internally building a more solid, scalable relational structure for analysis. Sources like SharePoint, Smartsheet and Excel were then connected, with transformations, relationships, metrics and indicators built in Power BI. Finally, the model was documented and presented through clear visualizations to support decision-making.",
    impact:
      "The solution turned scattered information into a clear, structured, useful tracking system for the operation. The dashboard significantly reduced manual consolidation time, improved visibility into the training process and enabled real-time decisions. Leadership teams could track the operation more efficiently, spot delays and optimize the follow-up of employees, instructors and modules.",
    tools: ["Power BI", "Power Query", "DAX", "SharePoint", "Smartsheet", "Excel", "Data Modeling", "Automation"],
    metrics: [
      { label: "Area", value: "Operations / Training" },
      { label: "Type", value: "Executive-operational dashboard" },
      { label: "Sources", value: "SharePoint · Smartsheet · Excel" },
      { label: "Status", value: "Live" },
    ],
    visualHighlights: [
      "Quarterly compliance matrix",
      "Per-employee tracking",
      "Transcript status",
      "Compliance by location",
      "Daily progress indicators",
      "Filters by module, phase, date and status",
    ],
    cover: "/images/projects/airline-training-dashboard-cover.png",
    images: [
      "/images/projects/airline-training-dashboard-cover.png",
      "/images/projects/airline-training-dashboard-01.png",
      "/images/projects/airline-training-dashboard-02.png",
    ],
  },

  {
    id: "nokta-project-portfolio",
    slug: "nokta-project-portafolio-digital",
    title: "NOKTA Project — Interactive Digital Portfolio",
    category: "Digital Product",
    year: 2026,
    status: "Personal project · Evolving",
    featured: true,
    confidentiality: "Public project",
    shortDescription:
      "Digital portfolio designed as an interactive experience to present professional profile, services, projects, journal and personal brand under the NOKTA visual identity.",
    description:
      "NOKTA Project is a personal digital platform built to bring together professional experience, data projects, digital services, creative vision and lifestyle content in a modern, cinematic, easy-to-navigate web experience.",
    context:
      "NOKTA Project started as a personal platform to bring together, in one place, professional experience, data projects, digital services, creative vision and lifestyle content. The goal wasn't to build a traditional résumé, but a digital experience that clearly and memorably communicates who Nicolás Castaño is and what kind of solutions he can build.",
    problem:
      "The main challenge was turning scattered professional information — résumé, projects, services, visual identity, personal experiences and technical skills — into a coherent, appealing, easy-to-navigate digital narrative. A traditional portfolio could show the information, but it didn't fully convey the mix of data, automation, visual thinking and personal brand. A platform was needed that could work as a professional introduction, a project showcase and a future base for digital services.",
    solution:
      "A web portfolio was built under the NOKTA Project brand, with a dark, cinematic, minimalist aesthetic inspired by depth, precision, data and the brand's visual universe. The platform brings together a professional profile, interactive CV, services, journal, contact and projects sections, with bilingual support (Spanish / English). It was also designed with a scalable architecture to add new case studies, dashboards, applied-AI projects and future integrations.",
    process:
      "The process started with defining NOKTA's visual identity — color palette, use of the symbol, cinematic aesthetic and tone of voice. The site's architecture was then structured into clear sections, prioritizing a professional experience over a sales page. The interface was then built using reusable components, editable data files and a structure ready to grow, so new experiences, services, projects or journal entries could be added without rebuilding the whole design.",
    impact:
      "The project turned a traditional résumé into a more powerful, visual, differentiated digital experience. NOKTA Project works as a living platform, able to evolve with new projects, services, dashboards, AI models and personal content. The portfolio also serves as direct proof of skills in web design, content structuring, frontend development, personal branding and digital product building.",
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "next-intl", "Vercel", "GitHub", "UX/UI", "Information Architecture"],
    metrics: [
      { label: "Area", value: "Personal brand / Digital product" },
      { label: "Type", value: "Interactive web portfolio" },
      { label: "Stack", value: "Next.js · React · Tailwind CSS" },
      { label: "Status", value: "Evolving" },
    ],
    visualHighlights: [
      "Cinematic home",
      "Interactive CV",
      "Visual journal",
      "NOKTA Studio services",
      "Projects section",
      "NOKTA visual identity",
      "Responsive design",
      "Editable, data-file-driven architecture",
    ],
    cover: "/images/projects/nokta-portfolio-cover.png",
    images: [
      "/images/projects/nokta-portfolio-cover.png",
      "/images/projects/nokta-portfolio-01.png",
      "/images/projects/nokta-portfolio-02.png",
      "/images/projects/nokta-portfolio-03.png",
      "/images/projects/nokta-portfolio-04.png",
    ],
  },

  {
    id: "training-reminders-automation",
    slug: "automatizacion-recordatorios-entrenamiento",
    title: "Training Reminder Automation with Power Automate",
    category: "Automation",
    year: 2026,
    status: "Applied project · Automated flow",
    featured: true,
    confidentiality: "Sensitive information anonymized",
    shortDescription:
      "Automated system connected to Power BI and external sources to detect employees with pending training and send personalized email and text reminders.",
    description:
      "Operational automation built with Power Automate to identify people with pending virtual training and send personalized email and SMS alerts before the end of the day.",
    context:
      "The training operation required daily follow-up with people who hadn't yet completed their virtual training cycles. These trainings were measured in hours and had to be finished within specific time windows, so timely alerts before end-of-day were needed. The manual process wasn't efficient enough to identify daily who had pending training, which units they needed to complete, and how to reach them quickly.",
    problem:
      "A system was needed that could automatically detect people who hadn't completed their virtual training cycle and send them personalized reminders about pending units before the day closed. Alerts also couldn't be sent in bulk and indiscriminately — only to the people actually involved in each case. Notifications also had to go out by both email and text message, to increase the odds of contact and compliance.",
    solution:
      "An automated flow was built with Power Automate, connected to Power BI and several external sources. The system identifies daily who needs to complete specific trainings and triggers personalized notifications based on defined conditions. The solution sends automatic emails through Outlook and text messages through Twilio, combining business rules, scheduled run times and data cleansing to reach only the people who genuinely need the reminder.",
    process:
      "The best integration options with Power BI and available sources were evaluated first. Connecting directly to the Power BI data model was one of the main options considered, to get the most up-to-date information about the process. A Power Automate flow was then designed with triggers scheduled at specific times of day. The flow cleans the data, identifies records that meet the alert conditions, and generates personalized notifications. Outlook was integrated for email, while Twilio was used as the external service connected to Power Automate for text messages.",
    impact:
      "The automation had a significant impact on training follow-up. Once automatic reminders were in place, the number of people completing courses increased considerably and training dropout decreased. Although the impact wasn't formally quantified, the teams involved noted a clear improvement in compliance. Building on this result, the direct-contact process with candidates via phone calls was also strengthened, further increasing the training success rate.",
    tools: ["Power Automate", "Power BI", "SharePoint", "Twilio", "Outlook", "Excel", "Python", "Power Platform", "Conditional rules", "Process automation"],
    metrics: [
      { label: "Area", value: "Operations / Training" },
      { label: "Type", value: "Alert automation" },
      { label: "Channels", value: "Email and SMS" },
      { label: "Status", value: "Live" },
    ],
    visualHighlights: [
      "Automatic detection of pending users",
      "Time-scheduled triggers",
      "Power BI integration",
      "Automatic email sending",
      "Automatic SMS via Twilio",
      "Data cleansing",
      "Personalized notifications",
      "Reduced manual follow-up",
    ],
    cover: "/images/projects/training-reminders-automation-cover.png",
    images: ["/images/projects/training-reminders-automation-cover.png"],
  },

  {
    id: "urban-recreational-land-classification",
    slug: "clasificacion-suelo-urbano-recreativo-deep-learning",
    title: "Recreational Urban Land Classification with Deep Learning",
    category: "Data Science",
    year: 2024,
    status: "Applied master's project",
    featured: true,
    confidentiality: "Academic project",
    shortDescription:
      "Deep-learning model based on convolutional neural networks to classify, identify and count public recreational spaces in urban satellite imagery.",
    description:
      "Applied data science project focused on the automatic classification of urban recreational spaces — such as parks and sports courts — using convolutional neural networks applied to satellite imagery.",
    context:
      "Rapid urban growth has put growing pressure on public spaces meant for green areas, parks and recreation. Yet many cities lack accurate, up-to-date, territorially detailed information about the location and extent of these spaces. This information gap limits the ability to plan, measure urban deficits and design public policy aimed at improving quality of life in urban settings.",
    problem:
      "Traditional satellite-image classification methods — Random Forest, SVM, or vegetation-index-based approaches — struggle to accurately identify complex urban objects like parks, sports courts and recreational spaces. The challenge was to build a model able to classify, identify and count these spaces from satellite imagery, improving on conventional methods' accuracy and making it applicable to real urban-planning contexts.",
    solution:
      "An image classification model based on Convolutional Neural Networks (CNN) was implemented to detect and classify public recreational spaces on urban land. The project used multiple satellite-image datasets, trained deep-learning architectures, compared results against traditional machine-learning models, and tested recreational-area counting by splitting images into sections.",
    process:
      "Development started by defining the urban-planning problem and reviewing prior work on automatic satellite-image classification. Different datasets were then gathered and organized, including WHU-RS19, UCMerced LandUse, PatternNET, Optimal_31, MLRSNet, a mixed dataset and a custom dataset built from satellite images cropped in QGIS. Convolutional neural network architectures were then trained and evaluated to classify recreational spaces, and results were compared against traditional machine-learning models such as Random Forest, SVM and KNN. Finally, the model was tested in a practical setting, including a web interface to upload images, split them, and get classification and counting results.",
    impact:
      "The project produced an applied solution combining computer vision, deep learning and geospatial analysis to support the identification of urban recreational spaces. This approach can serve as a foundation for more up-to-date inventories of parks and sports courts, support urban-planning processes, and enable future territorial-monitoring tools based on satellite imagery.",
    tools: ["Python", "TensorFlow", "Keras", "PyTorch", "Scikit-learn", "QGIS", "Flask", "CNN", "Deep Learning", "Computer Vision", "Remote Sensing", "Machine Learning", "Image Classification"],
    metrics: [
      { label: "Area", value: "Urban planning / Computer vision" },
      { label: "Type", value: "Applied master's project" },
      { label: "Approach", value: "Satellite image classification" },
      { label: "Status", value: "Completed" },
    ],
    visualHighlights: [
      "Urban recreational space classification",
      "Convolutional neural networks",
      "Satellite imagery",
      "Comparison with traditional models",
      "Recreational space counting",
      "Custom dataset",
      "Testing on real urban imagery",
      "Web interface for image analysis",
    ],
    cover: "/images/projects/urban-recreational-classification-cover.png",
    images: [
      "/images/projects/urban-recreational-classification-cover.png",
      "/images/projects/urban-recreational-classification-01.png",
    ],
  },

  {
    id: "rop-prediction-microservice",
    slug: "microservicio-prediccion-rop",
    title: "Predictive ML System for Drilling Operations",
    category: "Data Science",
    domainTag: "Petroleum Engineering",
    year: 2021,
    status: "Undergraduate thesis",
    featured: true,
    confidentiality: "Technical information anonymized",
    shortDescription:
      "End-to-end Machine Learning solution to predict rate of penetration (ROP) using operational drilling data.",
    description:
      "Applied Machine Learning project focused on predicting rate of penetration (ROP) in a hard, abrasive rock formation through exploratory analysis, predictive modeling and deployment of a web microservice.",
    context:
      "During well drilling, rate of penetration (ROP) is a critical variable for optimizing performance, reducing operational time and lowering costs. In hard, abrasive formations, predicting ROP becomes more complex due to the non-linear behavior of drilling parameters, bit wear and formation-specific conditions. Many traditional models consider a limited number of variables, which can reduce their effectiveness in complex drilling environments.",
    problem:
      "The challenge was to analyze real drilling data from a specific rock formation and build a predictive model able to estimate ROP more accurately. The solution had to go beyond theoretical analysis, integrating data cleaning, statistical analysis, machine-learning modeling, performance evaluation and deployment in a web application accessible to technical users.",
    solution:
      "A web microservice was built to predict ROP using supervised machine-learning models. The project covered exploration, cleaning, feature engineering, comparison of XGBoost, LightGBM and KNN models, and evaluation via R², MAE and RMSE. The final application lets users enter operational drilling parameters and get an ROP prediction for the formation under study.",
    process:
      "The methodology followed a CRISP-DM-style approach. Business and drilling-problem understanding came first. Data from four wells was then cleaned, filtering records down to the formation of interest and effective drilling time. An exploratory and descriptive analysis followed, including histograms, boxplots, outlier treatment and Pearson/Spearman correlation analysis. Predictive analysis came next, evaluating models such as KNN, LightGBM and XGBoost. Hyperparameters were tuned, metrics like R², MAE and RMSE were compared, and a microservice was finally deployed with Streamlit, GitHub and Heroku.",
    impact:
      "The project brought predictive analytics, data engineering and software development together in an end-to-end solution. It turned operational drilling data into an accessible predictive tool to support technical decisions in hard, abrasive formations. It also demonstrated the potential of applying machine learning in industrial operations to estimate key variables, improve process understanding and enable future optimization.",
    tools: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-learn", "PyCaret", "Optuna", "Plotly", "Joblib", "Streamlit", "GitHub", "Heroku", "KNN", "LightGBM", "XGBoost", "Machine Learning"],
    metrics: [
      { label: "Area", value: "Machine Learning / Predictive analytics" },
      { label: "Type", value: "Undergraduate thesis" },
      { label: "Target variable", value: "ROP" },
      { label: "Status", value: "Completed" },
    ],
    visualHighlights: [
      "ROP prediction",
      "Hard, abrasive formation",
      "Exploratory analysis of drilling data",
      "Supervised machine-learning models",
      "Comparison of KNN, LightGBM and XGBoost",
      "Evaluation with R², MAE and RMSE",
      "Web application with Streamlit",
      "Deployed on Heroku",
    ],
    cover: "/images/projects/rop-prediction-microservice-cover.png",
    images: [
      "/images/projects/rop-prediction-microservice-cover.png",
      "/images/projects/rop-prediction-microservice-01.png",
    ],
  },

  {
    id: "enterprise-process-automation-system",
    slug: "sistema-automatizacion-procesos-empresariales",
    title: "Enterprise Automation System for Operations, Purchasing and Projects",
    category: "Automation",
    year: 2026,
    status: "Functional design and technology architecture",
    featured: true,
    confidentiality: "Confidential client · Information anonymized",
    shortDescription:
      "Design of a comprehensive web platform to centralize commercial, operational, administrative, purchasing, inventory and HR processes at an energy engineering company.",
    description:
      "Digital-transformation project aimed at replacing manual, fragmented processes with a centralized, traceable, measurable web ecosystem, featuring dynamic forms, a relational database, dashboards, user roles, automatic alerts and end-to-end project management.",
    context:
      "A company providing engineering solutions for optimizing energy and operational resources managed most of its processes through Excel files, standalone documents and basic office tools. Information was scattered across different areas, which made traceability difficult, created data duplication, limited operational control and made it hard to obtain reliable indicators for decision-making.",
    problem:
      "The main problem was the absence of a centralized system connecting commercial, administrative, operational, purchasing, inventory and HR processes. Each area managed critical information independently, causing rework, low visibility into the status of proposals and projects, difficulty controlling costs, weak document traceability, no timely alerts, and heavy reliance on manual processes.",
    solution:
      "A comprehensive web platform was designed to manage the full operational cycle: from registering commercial opportunities and requirements, to building proposals, calculating costs, approving offers, generating purchase orders, controlling materials, executing projects, tracking HR, hiring, assigning equipment, closing projects and delivering to the client. The solution was designed as a centralized system with dynamic forms, user and permission management, status traceability, version control, a relational database, interactive dashboards and automatic alerts.",
    process:
      "The process started with a detailed mapping of the company's current workflows, identifying areas, owners, forms, business rules, inputs, expected outputs and critical points. The processes were organized into two main phases plus complementary modules.\n\nCommercial phase: the flow was designed to register opportunities, analyze requirements, structure proposals, calculate costs, include materials and services, define commercial terms, approve offers and generate documents. Automatic generation of downloadable offer documents was also proposed, using data stored in the database and predefined fields such as purpose, scope, deliverables, applicable standards, general terms, payment terms and clarifying notes.\n\nExecution phase: project control was designed starting from receiving a purchase order or contract, creating the cost center, assigning resources, the purchasing plan, acquiring materials and tools, tracking operational progress, managing changes, delivering to the client and measuring satisfaction. Daily progress reports, operational-efficiency indicators and cost control were also included.\n\nPurchasing and inventory: a flow was designed to handle different scenarios — orders tied to a project, internal purchases linked to cost centers, open quotes, materials available in inventory, missing materials, multiple suppliers, shipment tracking, confirmation of arrival on site and validation against the purchase order.\n\nHR: the flow covered recruitment, hiring, onboarding, affiliations, equipment handover, gear, courses, technical tests, performance evaluation and linking employees to projects. The solution included a competency matrix to validate experience, availability and role requirements, connected to inventory to deduct issued gear and PPE.",
    impact:
      "The expected impact was turning a manual, fragmented operation into a centralized, traceable, measurable digital ecosystem. The solution would reduce data-entry errors, improve traceability of proposals and projects, speed up information lookup, control costs, support indicator-driven decision-making, standardize internal processes, improve purchasing and resource tracking, strengthen document management and enable a full view of each project's status. By integrating dashboards and alerts, the company could anticipate delays, identify risks and follow up on critical milestones in time.",
    tools: ["Flask", "Python", "SQL Server", "AWS EC2", "Amazon RDS", "Power BI", "Outlook", "Dynamic forms", "Relational database", "Dashboards", "Automatic alerts", "User and role management", "Entity-relationship modeling", "Process automation", "Software architecture"],
    metrics: [
      { label: "Area", value: "Enterprise operations / Energy engineering" },
      { label: "Type", value: "Custom ERP / Web platform" },
      { label: "Scope", value: "Commercial · Purchasing · Projects · Inventory · HR" },
      { label: "Status", value: "Functional design and technology architecture" },
    ],
    visualHighlights: [
      "Entity-relationship model",
      "Commercial and operational flows",
      "Dynamic forms",
      "User and permission management",
      "Status traceability",
      "Purchasing and inventory control",
      "Project tracking",
      "Interactive dashboards",
      "Automatic alerts",
      "Document generation",
      "Competency matrix",
      "Budget control",
    ],
    cover: "/images/projects/enterprise-automation-system-cover.png",
    images: [
      "/images/projects/enterprise-automation-system-cover.png",
      "/images/projects/enterprise-automation-system-01.png",
      "/images/projects/enterprise-automation-system-02.png",
      "/images/projects/enterprise-automation-system-03.png",
    ],
  },

  {
    id: "gender-classification-model",
    slug: "modelo-clasificacion-genero-nombres",
    title: "Name-Based Gender Classification Model",
    category: "Data Science",
    year: 2025,
    status: "Applied project",
    featured: false,
    confidentiality: "Sensitive information anonymized",
    shortDescription:
      "Natural language processing and text-similarity model to classify people's gender from their name across massive databases.",
    description:
      "Data science project focused on detecting a person's likely gender from their name, combining data cleaning, official dictionaries, text processing, classification rules and Levenshtein similarity over a database of roughly 12 million records.",
    context:
      "The organization needed to run gender-focused statistical and descriptive analysis, but the available variable wasn't properly filled in or reliable enough for confident analysis. The database held roughly 12 million people, so any manual solution was unworkable. The challenge was to build a reproducible, scalable, sufficiently accurate methodology to infer likely gender from each person's name.",
    problem:
      "The main problem was the lack of a reliable gender variable in a massive database. This limited the ability to run differential analysis, segmentation, statistical reporting and gender-focused descriptive studies. Names could also be incomplete, misspelled, duplicated, with typos, accents, special characters or spelling variations that prevented direct classification through simple rules.",
    solution:
      "A hybrid classification model was built based on text processing, name dictionaries, validation rules and Levenshtein similarity. It took a massive database of full names as input and produced a probable male/female classification as output, along with unclassifiable records when the similarity or confidence level wasn't sufficient.",
    process:
      "Official databases and reference sources with roughly 60,000 common Spanish-language names, classified as male or female, were gathered and consolidated first. A cleaning, normalization and special-character/accent/sign/whitespace-removal process followed, along with spelling-variation handling. Where a name appeared under both genders, it was manually reviewed and resolved to reduce ambiguity.\n\nAn exact-match classification layer was then implemented, where names matching the dictionary directly were assigned to their corresponding category. For misspelled names or spelling variations, Levenshtein similarity was applied to find the closest name and estimate the probable gender. Records whose similarity level didn't clear a minimum threshold were flagged as unclassifiable, to avoid unreliable assignments.",
    impact:
      "The project enabled gender-based analysis on a massive database that previously lacked a sufficiently reliable variable. The solution classified roughly 95% of records, with accuracy around 85% on the evaluated cases. This enabled higher-value statistical analysis, improved information segmentation, and made usable a variable that had previously been incomplete, poorly filled in or unusable for decision-making.",
    tools: ["Python", "Pandas", "NumPy", "Scikit-learn", "Levenshtein", "Data cleaning", "NLP", "Text similarity", "Name dictionaries", "Large-scale data processing"],
    metrics: [
      { label: "Area", value: "NLP / Data Science" },
      { label: "Type", value: "Text classification" },
      { label: "Scale", value: "12 million records" },
      { label: "Result", value: "95% of records classified" },
    ],
    visualHighlights: [
      "Automatic name-based classification",
      "Text cleaning and normalization",
      "Spanish-language name dictionaries",
      "Levenshtein similarity",
      "Large-scale data processing",
      "Male / female classification",
      "Unclassifiable records flagged for low confidence",
      "Enabled gender-based statistical analysis",
    ],
    cover: "/images/projects/gender-classification-model-cover.png",
    images: ["/images/projects/gender-classification-model-cover.png"],
  },

  {
    id: "entity-normalization-nit-matching",
    slug: "normalizacion-entidades-nit-matching",
    title: "Entity Normalization and Tax-ID Matching",
    category: "Data Engineering",
    year: 2025,
    status: "Applied project",
    featured: false,
    confidentiality: "Institutional information anonymized",
    shortDescription:
      "Cleaning, standardization and matching process to build an entity master that unified names, tax IDs (NIT) and spelling variations across government databases.",
    description:
      "Data-quality project focused on normalizing entities from names and tax IDs, building a reference master able to connect different spellings to a verified institutional identity.",
    context:
      "The government databases used for analysis weren't fully standardized or verified. The same entity could appear under multiple names, abbreviations, typos, character differences, business-name variations or identification inconsistencies. This made it hard to rely on variables like tax ID and entity name for confident analysis, especially when information needed to be cross-referenced across platforms or sources.",
    problem:
      "The main problem was the lack of a single, reliable structure for identifying entities. Names, IDs and descriptive variables were written differently in each database, causing duplication, aggregation errors, loss of traceability and unreliable statistical results. Without an entity master, analyses could under- or overestimate information, affect indicators and limit data-driven decision-making.",
    solution:
      "An entity master was built, linking each entity's official name to the different forms it could take across non-standardized databases. This master acted as a reference table for matching processes, enabling identification, reconciliation and consolidation of entities based on tax ID, official name and textual variations found across sources.",
    process:
      "Institutional sources containing tax IDs and official entity names were gathered first. A cleaning, normalization and text-standardization process followed, removing invalid characters, accents, signs, unnecessary whitespace, formatting differences and irrelevant spelling variations. Name-approximation rules, character-length checks, text similarity and cross-validation with external sources were then applied.\n\nOnce the information was consolidated, a final table was built linking each entity's official name, its tax ID, and the different forms it could take in dirty or non-standardized databases. The information was finally loaded into a SQL database for use in later matching and analysis processes across different information sources.",
    impact:
      "The project standardized roughly 25,000 entities, improving the quality and reliability of downstream analysis. The entity master enabled more accurate data cross-referencing, reduced duplication, improved indicator aggregation and strengthened data-driven decision-making. With a stronger institutional reference in place, subsequent descriptive analyses and reports gained more value, traceability and consistency.",
    tools: ["Python", "Pandas", "SQL", "SQL Server", "Power BI", "Data cleaning", "Text normalization", "Matching", "Name similarity", "Institutional sources", "Data Quality", "Data Engineering"],
    metrics: [
      { label: "Area", value: "Data Quality / Data Engineering" },
      { label: "Type", value: "Entity master" },
      { label: "Scale", value: "25,000 entities standardized" },
      { label: "Status", value: "Live" },
    ],
    visualHighlights: [
      "Entity master",
      "Tax ID normalization",
      "Institutional name cleaning",
      "Matching by name and ID number",
      "Entity reconciliation",
      "SQL integration",
      "More reliable analysis",
      "Reduced duplication",
      "Government data preparation",
    ],
    cover: "/images/projects/entity-normalization-nit-matching-cover.png",
    images: ["/images/projects/entity-normalization-nit-matching-cover.png"],
  },

  {
    id: "public-contracting-food-dashboard",
    slug: "dashboard-contratacion-publica-alimentacion",
    title: "Public Procurement Dashboard for Institutional Food Analysis",
    category: "Business Intelligence",
    year: 2025,
    status: "Applied project using public data",
    featured: true,
    confidentiality: "Public information",
    shortDescription:
      "Dashboard built from public government procurement data to analyze contracts tied to institutional food services — providers, amounts, territorial coverage and contract behavior.",
    description:
      "Business Intelligence and Machine Learning project focused on identifying, classifying and visualizing public contracts tied to institutional food services. The solution combined natural language processing, automatic contract classification, data modeling in Power BI, geographic visualization and institutional dashboard design.",
    context:
      "The project analyzed public procurement related to institutional food services using information available on public government-contracting platforms. The goal was to understand which contracts were tied to food-related goods or services, their amounts, where in the country they were carried out, who the main providers were, and how contracting was distributed territorially.",
    problem:
      "The main obstacle was that many contracts registered on public procurement platforms didn't explicitly mention words related to food or food services, even though in practice they belonged to that category. A direct keyword search was therefore insufficient and produced an incomplete view of the phenomenon. The information also needed to be structured, cleaned, classified and turned into an analytical model that could be explored from different angles.",
    solution:
      "A two-layer solution was built. First, a Machine Learning algorithm in Python was developed to classify public contracts and determine which ones related to institutional food services. A balanced sample of positive and negative contracts was used to train a model able to identify textual patterns beyond exact keyword matches. The classified contracts were then integrated into Power BI to build an interactive, visually engaging, easy-to-navigate, decision-oriented dashboard.",
    process:
      "The process started with gathering and cleaning public government-contracting information. A balanced sample of roughly 1,000 positive and 1,000 negative contracts was then built, distinguishing food-related contracts from unrelated ones. Text-cleaning techniques, data preparation and classification-model training in Python were applied to this base.\n\nThe model identified food-related contracts within public procurement, classifying roughly 10,000 contracts into that category. A data model was then designed from scratch in Power BI, organizing dimensions, facts, relationships, DAX measures, filters and internal navigation. Precise geographic information was also incorporated through JSON-based maps, enabling territorial-distribution analysis of the contracts.\n\nThe dashboard was built following visualization best practices, integrated navigation, visual hierarchy, brand-aligned design and a clear structure so users could explore the information intuitively.",
    impact:
      "The project turned scattered, hard-to-analyze public information into a clear, navigable, decision-oriented visual tool. The solution made it easier to identify food-related institutional contracts, analyze amounts, leading providers, coverage areas and territorial distribution. The dashboard also became a visual and methodological reference within the organization — other dashboards with a similar style were later built based on it, following design best practices, analytical efficiency and brand guidelines.",
    tools: ["Power BI", "Python", "Pandas", "Scikit-learn", "NLP", "Machine Learning", "Text classification", "DAX", "Power Query", "JSON maps", "Data Modeling", "Geographic visualization", "Data Cleaning", "Data Storytelling"],
    metrics: [
      { label: "Area", value: "Public procurement / Institutional food services" },
      { label: "Type", value: "ML-powered analytical dashboard" },
      { label: "Training base", value: "1,000 positive and 1,000 negative contracts" },
      { label: "Result", value: "~10,000 contracts classified" },
    ],
    visualHighlights: [
      "Automatic classification of public contracts",
      "Institutional food procurement analysis",
      "Contract-amount visualization",
      "Identification of leading providers",
      "Territorial analysis by zone",
      "Geographic maps with JSON files",
      "Internal navigation in Power BI",
      "Data model built from scratch",
      "Brand-aligned design",
      "Standard dashboard template for new institutional reports",
    ],
    cover: "/images/projects/public-contracting-food-dashboard-cover.png",
    images: [
      "/images/projects/public-contracting-food-dashboard-cover.png",
      "/images/projects/public-contracting-food-dashboard-01.png",
      "/images/projects/public-contracting-food-dashboard-02.png",
      "/images/projects/public-contracting-food-dashboard-03.png",
      "/images/projects/public-contracting-food-dashboard-04.png",
    ],
  },
];

/** Filter categories for the /projects page. "All" is the default filter. */
export const projectCategories = [
  "All",
  "Business Intelligence",
  "Automation",
  "Digital Product",
  "Data Science",
  "Data Engineering",
] as const;

export type ProjectFilter = (typeof projectCategories)[number];
