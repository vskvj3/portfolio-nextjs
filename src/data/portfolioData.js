export const personalInfo = {
  name: "Visakh Vijay O",
  role: "Software Engineer",
  specialization: "Data Engineering & Distributed Systems",
  tagline: "Building reliable data platforms and distributed systems with Python, Spark, and Kafka.",
  bio: "Software Engineer specializing in data engineering and distributed systems, with 2+ years of experience building production batch and streaming pipelines using Python, SQL, Spark, Kafka, and Azure Databricks. Experienced in distributed processing, data quality, and end-to-end production delivery.",
  location: "Trivandrum, India",
  email: "imvisakhvijay@gmail.com",
  github: "https://github.com/vskvj3",
  linkedin: "https://linkedin.com/in/visakhvj3",
  profileImage: "/images/profile.jpeg",
  resumeUrl: "/Visakh_Vijay_Product_Data_Engineer_v5.pdf",
};

export const experience = [
  {
    title: "Data Engineer (Associate I - Data Engineering)",
    company: "UST",
    period: "Aug 2024 – Present",
    location: "Trivandrum, India",
    type: "work",
    description: "Building and operating production data interfaces and pipelines for a U.S. retailer with more than 2,000 stores.",
    bullets: [
      "Owned six production data interfaces comprising multiple PySpark and Databricks pipelines, integrating legacy and ERP systems.",
      "Reduced distributed Spark workload execution time by 33% through join tuning, caching, and partitioning.",
      "Migrated a batch pipeline to Kafka-based streaming, eliminating observed out-of-memory failures and reducing processing lag to under 20 minutes.",
      "Implemented hash-based incremental processing for item master data, reducing ingestion volume by 60% and pipeline runtime by 20%.",
      "Engineered a multithreaded Python client for REST API-based data migration, reducing end-to-end execution time by 33%.",
      "Implemented idempotent MERGE writes, business-rule deduplication, validation failure thresholds, and stage-level recovery across bronze, silver, and gold tables.",
      "Developed BigQuery data models and optimized SQL for cross-cloud ingestion, with automated retries and alerting.",
      "Contributed to architecture reviews, unit testing, peer reviews, QA, GitHub releases, and production incident resolution within SLAs.",
    ],
    technologies: [
      "Python",
      "PySpark",
      "Spark",
      "Kafka",
      "Azure Databricks",
      "Azure Data Factory",
      "BigQuery",
      "SQL",
    ],
  },
];

export const education = [
  {
    title: "B.Tech Computer Science and Engineering",
    institution: "Government Engineering College, Kottayam (RIT Kottayam)",
    period: "2020 – 2024",
    description: "CGPA: 8.13/10",
  },
];

export const certifications = [
  "Microsoft Certified: Azure Data Engineer Associate (DP-203)",
  "Claude Certified Developer – Foundations",
];

export const achievements = [
  "Solved 700+ data structures and algorithms problems on LeetCode and GeeksforGeeks.",
];

export const skillCategories = [
  {
    name: "Languages",
    skills: [
      "Python",
      "SQL",
      "Java",
      "Go",
    ],
  },
  {
    name: "Data Processing",
    skills: [
      "Apache Spark",
      "PySpark",
      "Spark SQL",
      "Kafka",
      "Structured Streaming",
      "Delta Lake",
    ],
  },
  {
    name: "Cloud & Databases",
    skills: [
      "Azure Databricks",
      "Azure Data Factory",
      "BigQuery",
      "SQL Server",
      "MySQL",
    ],
  },
  {
    name: "Data Engineering",
    skills: [
      "ETL/ELT",
      "Data Modeling",
      "SCD Type 2",
      "Data Quality",
      "REST APIs",
      "Git",
      "Linux",
      "Docker",
      "CI/CD",
    ],
  },
  {
    name: "AI & Developer Tools",
    skills: [
      "Claude Code",
      "GitHub Copilot",
      "ChatGPT",
      "Prompt Engineering",
      "Structured Outputs",
      "AI-assisted Testing",
      "Debugging",
      "Refactoring",
    ],
  },
];

// Featured project IDs — these appear on the homepage
export const featuredProjectIds = ["Geomys", "SwiggyDataPipeline", "dposn"];

export const aboutStory = [
  "I build production batch and streaming data pipelines using Python, SQL, Spark, Kafka, and Azure Databricks.",
  "At UST, I work on data interfaces integrating legacy and ERP systems, improving pipeline performance, data quality, and operational reliability.",
  "I enjoy solving distributed processing challenges and delivering reliable data systems end to end.",
];

export const terminalResponses = {
  whoami: `Software Engineer specializing in data engineering and distributed systems.
Experienced in building production batch and streaming pipelines, optimizing Spark workloads, and improving data quality.
Currently working at UST. Always exploring system design, performance, and architecture.`,
  help: `Available commands:
  help      - Show this help message
  whoami    - Display user information
  clear     - Clear the terminal
  contact   - Show contact information
  projects  - View my projects`,
  contact: `Contact Information:
  Email:    imvisakhvijay@gmail.com
  LinkedIn: linkedin.com/in/visakhvj3
  GitHub:   github.com/vskvj3`,
  projects: `Redirecting to projects page...`,
};