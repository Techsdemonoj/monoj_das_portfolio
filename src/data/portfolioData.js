// ============================================================================
// RESUME DATA & CONFIGURATION (Easily customizable for public sharing)
// ============================================================================
export const PORTFOLIO_DATA = {
  personal: {
    name: "Monoj Das",
    role: "Data Analyst",
    tagline: "Transforming raw, high-volume data into scalable pipelines & actionable business intelligence.",
    location: "Kolkata, West Bengal, India",
    email: "monojdas.officials@gmail.com", // Replace with your actual email
    githubUrl: "https://github.com/Techsdemonoj", // Replace with your GitHub profile URL
    linkedinUrl: "https://www.linkedin.com/in/monoj-das-275238189/", // Replace with your LinkedIn profile URL
    availability: "Open to Data Analytics & Data Engineering Opportunities",
    summary:
      "Results-driven Data Analyst experienced in SQL database development, ETL pipeline design, distributed data processing, and business intelligence reporting. Skilled in transforming raw data into actionable insights using Python, AWS, Apache Spark, and Power BI."
  },
  experience: [
    {
      id: "exp-1",
      role: "Data Analyst",
      company: "Mobilewalla Information Solution Ltd",
      period: "June 2024 – Present",
      location: "Kolkata, India",
      current: true,
      description:
        "Leading analytical initiatives, optimizing complex analytical queries, and automating cloud-based data workflows to drive consumer intelligence insights.",
      highlights: [
        "Focused on large-scale data analysis, complex SQL query optimization (CTEs, Window Functions), and performance tuning.",
        "Designed and maintained automated cloud ETL workflows using AWS services and Python for daily data ingestion.",
        "Built interactive Power BI dashboards and automated reporting suites for cross-functional stakeholders."
      ],
      tags: ["SQL Optimization", "AWS ETL", "Python", "Power BI", "Data Modeling"]
    },
    {
      id: "exp-2",
      role: "ITES Executive",
      company: "iMerit Technology Service Pvt. Ltd",
      period: "December 2021 – June 2024",
      location: "Kolkata, India",
      current: false,
      description:
        "Managed end-to-end data operations, quality assurance frameworks, and high-precision structured data annotation pipelines for enterprise AI/ML datasets.",
      highlights: [
        "Managed high-throughput data operations and structured data annotation workflows across multiple client verticals.",
        "Implemented rigorous quality assurance (QA) metrics and validation checks, consistently maintaining >99% data accuracy.",
        "Collaborated with engineering teams to streamline operational bottlenecks using Advanced Excel and automated reporting."
      ],
      tags: ["Data Operations", "Quality Assurance", "Structured Data", "Advanced Excel"]
    }
  ],
  projects: [
    {
      id: "proj-1",
      title: "Real-Time EV Charging Analytics Platform",
      timeline: "Started March 2025",
      category: "Streaming Data Engineering",
      shortDesc:
        "End-to-end real-time streaming analytics platform ingesting telemetry from EV charging stations using Kafka/Kinesis and Databricks Delta Lake.",
      architecture: ["Apache Kafka", "AWS Kinesis", "Databricks", "PySpark", "Delta Lake", "Power BI"],
      metrics: [
        { label: "Architecture", value: "Medallion (Bronze/Silver/Gold)" },
        { label: "Processing", value: "Sub-second Micro-batching" },
        { label: "Storage Format", value: "ACID Delta Tables" }
      ],
      technicalDetails: [
        "Engineered real-time streaming ingestion pipelines capturing station utilization, voltage telemetry, and session events via Apache Kafka and AWS Kinesis.",
        "Implemented a multi-hop Medallion Architecture (Bronze, Silver, Gold) on Databricks using PySpark Structured Streaming and Delta Lake.",
        "Enforced schema evolution, deduplication, and automated data quality checks to serve clean Gold-layer aggregates for real-time Power BI executive dashboards."
      ]
    },
    {
      id: "proj-2",
      title: "High-Throughput Distributed Backend System on AWS",
      timeline: "Started April 2026",
      category: "Distributed Systems & Cloud",
      shortDesc:
        "Low-latency, fault-tolerant distributed backend engineered with Node.js, C++ compute modules, PostgreSQL, and Redis caching on AWS.",
      architecture: ["Node.js", "C++", "PostgreSQL", "Redis", "AWS EC2", "Docker"],
      metrics: [
        { label: "Compute Layer", value: "Node.js + Native C++" },
        { label: "Caching Strategy", value: "In-Memory Redis Cluster" },
        { label: "Deployment", value: "Containerized on AWS" }
      ],
      technicalDetails: [
        "Architected a distributed backend combining Node.js asynchronous I/O with high-performance C++ modules for CPU-intensive analytical payloads.",
        "Integrated Redis as a distributed caching and rate-limiting layer to offload read-heavy traffic from the primary PostgreSQL database.",
        "Optimized PostgreSQL indexing, connection pooling, and partitioning while containerizing services with Docker for scalable AWS deployment."
      ]
    }
  ],
  skills: [
    {
      category: "Data & Databases",
      icon: "Database",
      color: "emerald",
      items: [
        { name: "SQL (Window Functions, CTEs, Query Optimization)", level: "Expert" },
        { name: "PostgreSQL", level: "Advanced" },
        { name: "Delta Lake", level: "Advanced" },
        { name: "Redis", level: "Intermediate" }
      ]
    },
    {
      category: "Big Data & Cloud",
      icon: "Cloud",
      color: "cyan",
      items: [
        { name: "Apache Spark & PySpark", level: "Advanced" },
        { name: "Databricks", level: "Advanced" },
        { name: "AWS (EC2, S3, Lambda, Redshift, Athena, Glue)", level: "Advanced" },
        { name: "AWS CloudWatch & Kinesis", level: "Intermediate" },
        { name: "Apache Airflow", level: "Intermediate" },
        { name: "Apache Kafka", level: "Intermediate" }
      ]
    },
    {
      category: "Programming & Backend",
      icon: "Code2",
      color: "blue",
      items: [
        { name: "Python", level: "Advanced" },
        { name: "Node.js", level: "Intermediate" },
        { name: "C++", level: "Intermediate" }
      ]
    },
    {
      category: "BI & Tools",
      icon: "BarChart3",
      color: "teal",
      items: [
        { name: "Power BI", level: "Advanced" },
        { name: "Advanced Excel", level: "Expert" },
        { name: "Docker", level: "Intermediate" },
        { name: "Git", level: "Advanced" }
      ]
    }
  ],
  education: [
    {
      id: "edu-1",
      degree: "Bachelor of Technology (B.Tech)",
      institution: "Gargi Memorial Institute of Technology",
      period: "August 2019 – June 2023",
      location: "Kolkata, West Bengal"
    },
    {
      id: "edu-2",
      degree: "Diploma in Engineering",
      institution: "Engineering Institute for Junior Executives",
      period: "August 2017 – June 2019",
      location: "Howrah, West Bengal"
    }
  ]
};

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" }
];
