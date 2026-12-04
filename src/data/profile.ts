/**
 * ALL portfolio content lives here. Edit this file to update the site.
 * Items marked TODO are waiting on details from LinkedIn (Lektik role, extra skills).
 */

export const profile = {
  name: "Sandeep R Kurup",
  role: "AI Engineer",
  tagline: "I build agentic AI systems and the cloud backends that run them.",
  location: "Trivandrum, Kerala, India · Remote-ready",
  email: "sandeeprkurup.info@gmail.com",
  linkedin: "https://www.linkedin.com/in/sandeeprkurup",
  github: "https://github.com/Sandeep-R-Kurup",
  resume: "/resume.pdf",
  photo: "/photo.jpg" as string | null,
  siteUrl: "https://sandeep-portfolio-umber-eight.vercel.app",

  about: [
    "I'm an AI engineer with 3+ years of building production systems end to end, from multi-agent orchestration and RAG pipelines to the multi-tenant APIs, event-driven queues and cloud infrastructure underneath them.",
    "Most recently I've designed an orchestrator that runs configurable pipelines across 35+ specialized AI agents behind a single gateway, and event-driven AWS pipelines that process bulk uploads asynchronously. I care about clean API contracts, isolation and observability, and shipping features all the way to the UI.",
  ],

  stats: [
    { value: "3+", label: "years in production" },
    { value: "35+", label: "AI agents orchestrated" },
    { value: "50+", label: "files per async bulk pipeline" },
    { value: "30%", label: "fewer regression bugs" },
  ],
};

export type SkillGroup = { title: string; items: string[] };

export const skills: SkillGroup[] = [
  { title: "AI & LLM", items: ["LangChain", "LangGraph", "RAG", "Multi-agent orchestration", "AI evaluation pipelines"] },
  { title: "Backend", items: ["Node.js", "Express", "TypeScript", "Python", "FastAPI", "Java", "Spring Boot", "REST & webhooks", "Microservices"] },
  { title: "Frontend", items: ["React", "Redux", "React Router", "MERN stack"] },
  { title: "Cloud & DevOps", items: ["AWS ECS", "EC2", "Lambda", "EKS", "S3", "SQS", "Terraform", "Docker", "LocalStack", "CI/CD"] },
  { title: "Data", items: ["MongoDB", "Mongoose", "MySQL", "Schema & index design"] },
  { title: "Security & Quality", items: ["JWT / OAuth 2.0", "RBAC", "Audit logging", "Jest", "Supertest", "Feature flags"] },
];

export type Job = {
  company: string;
  org?: string;
  title: string;
  period: string;
  location: string;
  points: string[];
  stack: string[];
  todo?: boolean;
};

export const experience: Job[] = [
  {
    company: "Lektik",
    title: "TODO: title from LinkedIn",
    period: "TODO: dates",
    location: "TODO: location",
    points: ["TODO: what you built with LangChain, LangGraph, RAG, FastAPI, Spring Boot, ECS/EKS, Lambda and Terraform."],
    stack: ["LangChain", "LangGraph", "RAG", "FastAPI", "Spring Boot", "AWS", "Terraform"],
    todo: true,
  },
  {
    company: "Octagnt.ai",
    org: "Haspaces Technology Solutions",
    title: "Full Stack Developer (Backend-focused)",
    period: "Feb 2026 – Present",
    location: "Trivandrum, India",
    points: [
      "Designed an orchestrator running configurable multi-step pipelines across 35+ specialized AI agents behind a unified gateway with path-based routing.",
      "Engineered an AWS SQS-based async pipeline for bulk uploads of 50+ files with S3 storage, callback-driven entity extraction and background monitoring.",
      "Architected tenant-scoped, data-isolated REST APIs in Node.js, Express and TypeScript serving multiple enterprise organizations.",
      "Built cookie-based JWT auth with automatic token renewal and RBAC across 4 roles and 8 permission modules, plus a Dropbox OAuth handshake.",
      "Shipped public token-authenticated APIs for direct-to-S3 video uploads with anti-cheat tracking and automated AI evaluation.",
      "Built a weighted decision engine (D1–D9 dimensions) with automated qualification gates across assessment, voice screening and interviews.",
    ],
    stack: ["Node.js", "TypeScript", "AWS SQS", "S3", "MongoDB", "Docker", "LocalStack", "Jest"],
  },
  {
    company: "Skillkeepr Inc.",
    org: "Haspaces Technology Solutions",
    title: "Full Stack Developer",
    period: "Jun 2023 – Feb 2026",
    location: "Trivandrum, India",
    points: [
      "Led the migration of the Node.js backend from JavaScript to TypeScript, improving type safety and maintainability.",
      "Architected a compliance-grade audit logging service with buffered non-blocking writes, auto-capture middleware and sensitive-data redaction.",
      "Shipped Node.js microservices with LaunchDarkly feature flags for incremental rollouts and A/B testing.",
      "Engineered a configurable multi-level interview workflow engine exposed through REST APIs.",
      "Cut regression bugs by 30% with comprehensive Jest coverage; upgraded all services from Node 18 to 20 with zero downtime.",
    ],
    stack: ["Node.js", "TypeScript", "Express", "MongoDB", "LaunchDarkly", "React", "Jest"],
  },
];

export type Project = {
  title: string;
  summary: string;
  problem: string;
  architecture: string[];
  impact: string[];
  stack: string[];
  diagram?: "orchestrator" | "pipeline" | "rag";
  links?: { label: string; href: string }[];
  todo?: boolean;
};

export const projects: Project[] = [
  {
    title: "Multi-agent AI orchestrator",
    summary: "A gateway that runs configurable pipelines across 35+ specialized AI agents.",
    problem:
      "Hiring workflows needed many specialized AI agents (screening, evaluation, extraction) chained in different orders per customer, without breaking API contracts each time an agent was added.",
    architecture: [
      "Unified API gateway with path-based routing to each agent service",
      "Pipeline definitions stored as configuration, executed step by step by the orchestrator",
      "Tenant-scoped context passed through every step for data isolation",
    ],
    impact: ["35+ agents behind one stable contract", "New agents added without client changes"],
    stack: ["Node.js", "TypeScript", "Express", "MongoDB", "AWS"],
    diagram: "orchestrator",
  },
  {
    title: "Event-driven bulk processing pipeline",
    summary: "Async SQS + S3 pipeline for bulk uploads with AI entity extraction.",
    problem: "Recruiters upload dozens of documents at once; synchronous processing timed out and blocked the UI.",
    architecture: [
      "Files stream directly to S3, jobs fan out through SQS",
      "AI extraction services report back through callbacks",
      "Status polling + background monitor for stuck jobs; LocalStack for local parity",
    ],
    impact: ["50+ files per batch processed asynchronously", "UI stays responsive with live status"],
    stack: ["AWS SQS", "S3", "Node.js", "Docker", "LocalStack"],
    diagram: "pipeline",
  },
  {
    title: "TODO: RAG / LangGraph project at Lektik",
    summary: "TODO: one-line summary from LinkedIn.",
    problem: "TODO",
    architecture: ["TODO"],
    impact: ["TODO"],
    stack: ["LangChain", "LangGraph", "RAG", "FastAPI", "AWS EKS", "Terraform"],
    diagram: "rag",
    todo: true,
  },
];

export const education = {
  degree: "B.Tech, Electronics and Communication Engineering",
  school: "APJ Abdul Kalam Technological University (KTU), Kerala",
  year: "2021",
};
