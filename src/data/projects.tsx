import SlideShow from "@/components/slide-show";
import type { ReactNode } from "react";

const BASE_PATH = "/assets/projects-screenshots";

// ==========================================
// AUTOMATIC PROJECT COVER GENERATOR
// ==========================================
// Creates cover art without needing image files.

const makeCover = (
  title: string,
  subtitle: string,
  accent: string
): string => {
  const xml = (value: string) =>
    value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  // Shrink long titles so they never run into the emblem on the right.
  const titleSize = Math.min(72, Math.floor(1050 / (title.length * 0.62)));

  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#080f20"/>
        <stop offset="1" stop-color="#172239"/>
      </linearGradient>
      <radialGradient id="glow">
        <stop stop-color="${accent}" stop-opacity=".38"/>
        <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
      </radialGradient>
      <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
        <path d="M48 0H0V48" fill="none" stroke="#ffffff" stroke-opacity=".075"/>
      </pattern>
    </defs>
    <rect width="1200" height="675" fill="url(#bg)"/>
    <rect width="1200" height="675" fill="url(#grid)"/>
    <circle cx="930" cy="250" r="380" fill="url(#glow)"/>
    <path d="M890 165L1040 225V325C1040 440 971 504 890 546C809 504 740 440 740 325V225L890 165Z"
      fill="${accent}" fill-opacity=".11" stroke="${accent}" stroke-opacity=".8" stroke-width="4"/>
    <path d="M836 345L875 386L950 295" fill="none" stroke="${accent}" stroke-width="13"
      stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="72" y="84" width="12" height="12" rx="3" fill="${accent}"/>
    <text x="100" y="95" font-family="Arial,sans-serif" fill="#9db0cf" font-size="22" letter-spacing="7">DEVIN SIAHAAN / SELECTED WORK</text>
    <text x="72" y="345" font-family="Arial,sans-serif" fill="#ffffff" font-weight="800" font-size="${titleSize}">${xml(title)}</text>
    <text x="76" y="400" font-family="Arial,sans-serif" fill="#b9c5dc" font-size="25" letter-spacing="4">${xml(subtitle)}</text>
    <rect x="75" y="451" width="114" height="7" rx="3" fill="${accent}"/>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

const COVERS = {
  kawalriset: makeCover("KAWALRISET", "ACADEMIC CITATION INTELLIGENCE", "#f5b94a"),
  criLlm: makeCover("CRI + LLM", "UNDERGRADUATE THESIS", "#5bb4ff"),
  aegis: makeCover("AEGIS-X", "SECURITY OPERATION CENTER", "#18d6ba"),
  haproxy: makeCover("HA CLUSTER", "HAPROXY · MONGODB REPLICA SET", "#55d6a1"),
  ansible: makeCover("ANSIBLE INFRA", "DNS · WEB · LB · MAIL SERVER", "#ff7a6b"),
  task: makeCover("TASK MANAGER", "WEB APPLICATION", "#bd8bfa"),
};

// ==========================================
// TYPES
// ==========================================

export type Project = {
  id: string;
  /** Project kind as written in the CV, e.g. "Academic Project – Course Project". */
  category: string;
  title: string;
  /** Optional longer/official title (e.g. Indonesian thesis title). */
  fullTitle?: string;
  role: string;
  period: string;
  ongoing?: boolean;
  src: string;
  screenshots: string[];
  stack: string[];
  summary: string;
  highlights: string[];
  content: ReactNode;
  github?: string;
  live?: string;
};

// ==========================================
// PROJECT DETAIL COMPONENT
// ==========================================

function ProjectDetails({ project }: { project: Omit<Project, "content"> }) {
  return (
    <div className="space-y-6">
      {project.fullTitle && (
        <p className="rounded-lg border border-border bg-secondary/30 p-4 text-sm font-medium italic leading-relaxed text-foreground/90">
          {project.fullTitle}
        </p>
      )}

      <p className="leading-7 text-muted-foreground">{project.summary}</p>

      <div>
        <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
          Key Contributions
        </h3>
        <ul className="space-y-3">
          {project.highlights.map((item) => (
            <li
              key={item}
              className="flex gap-3 text-sm leading-7 text-foreground/85"
            >
              <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {project.screenshots.length > 0 && (
        <SlideShow images={project.screenshots} />
      )}
    </div>
  );
}

type ProjectInput = Omit<Project, "content">;

function defineProject(project: ProjectInput): Project {
  return { ...project, content: <ProjectDetails project={project} /> };
}

// ==========================================
// DEVIN SIAHAAN — PROJECTS (source: devinsiahaancv.pdf)
// Newest first.
// ==========================================

const projects: Project[] = [
  defineProject({
    id: "kawalriset",
    category: "Competition Project – Google Developer Hackathon",
    title: "KAWALRISET",
    fullTitle: "KAWALRISET: Evidence Driven Academic Citation and Revision Intelligence",
    role: "Full-Stack & AI Developer",
    period: "Nov 2026 – Dec 2026",
    ongoing: true,
    src: COVERS.kawalriset,
    screenshots: [],
    stack: ["LLM", "Document Parsing", "REST API", "Web App"],
    summary:
      "An evidence-driven platform that verifies academic citations against source literature and gives authors structured revision feedback.",
    highlights: [
      "Developed an evidence-driven citation verification pipeline to cross-reference academic claims against source literature and flag unsupported or misattributed references.",
      "Implemented automated revision intelligence features to track manuscript edits, evaluate argument consistency, and generate structured feedback for academic authors.",
      "Integrated LLM-based document analysis with structured text parsing to extract bibliographic metadata and surface verifiable supporting evidence.",
      "Built a responsive web interface and backend API workflow to handle document uploads, real-time verification results, and clear source traceability.",
    ],
  }),

  defineProject({
    id: "cri-llm-thesis",
    category: "Academic Project – Undergraduate Thesis",
    title: "Cybersecurity Readiness Index (CRI) with LLM",
    fullTitle:
      "Pengembangan Sistem Cybersecurity Readiness Index (CRI) Untuk Mengukur Kesiapsiagaan Menggunakan Domain Cyber Berbasis LLM",
    role: "Full Stack Developer & AI",
    period: "Jul 2026 – Feb 2027",
    ongoing: true,
    src: COVERS.criLlm,
    screenshots: [],
    stack: ["Laravel", "PHP", "MariaDB / MySQL", "LLaMA", "RBAC"],
    summary:
      "A web-based Cybersecurity Readiness Index system that uses a Large Language Model to generate and classify cybersecurity evaluation questions.",
    highlights: [
      "Developed a web-based Cybersecurity Readiness Index (CRI) system using Laravel and MariaDB/MySQL to manage evaluation data efficiently.",
      "Implemented authentication and dynamic role-based access control for 3 user roles (Admin, Teacher, Student).",
      "Integrated the LLaMA Large Language Model (LLM) to automatically generate diverse cybersecurity evaluation questions.",
      "Built an AI-driven recommendation pipeline to analyze, map, and classify questions into appropriate readiness indicators and domains.",
      "Connected frontend interfaces with AI backend modules to ensure reliable system functionality and seamless user workflows.",
    ],
  }),

  defineProject({
    id: "aegis-x",
    category: "Technical Project – Security Operations & AI",
    title: "AEGIS-X: Security Operation Center Platform",
    role: "Full-Stack & Security Engineer",
    period: "Jan 2026 – Mar 2026",
    src: COVERS.aegis,
    screenshots: [],
    stack: [
      "Next.js",
      "React Flow",
      "Python FastAPI",
      "Go",
      "Wazuh SIEM/XDR",
      "Sigma Rules",
      "MITRE ATT&CK",
      "PostgreSQL",
      "OpenSearch",
      "Docker",
      "LLM",
    ],
    summary:
      "An end-to-end Security Operations Center platform for real-time threat detection, AI-assisted investigation, and automated incident response.",
    highlights: [
      "Developed an end-to-end SOC platform using Next.js, Python FastAPI, and Go, integrated with Wazuh SIEM/XDR for real-time threat detection across multiple endpoints.",
      "Integrated an LLM to build an AI Security Analyst module that analyzes log findings, explains attack vectors, and recommends evidence-based mitigations.",
      "Implemented Sigma Rules for detection engineering and mapped security alerts to the MITRE ATT&CK framework to standardize threat investigation.",
      "Built a SOC investigation dashboard and an Interactive Attack Graph using React Flow to visualize correlations between IPs, devices, and suspicious activity sequences.",
      "Designed automated incident response workflows via playbook execution (e.g., automated IP blocking) and managed data infrastructure with PostgreSQL, OpenSearch, and Docker.",
    ],
  }),

  defineProject({
    id: "cri-student-platform",
    category: "Academic Project – Final Project II",
    title: "Cybersecurity Readiness Index Platform for SMA/SMK Students",
    fullTitle:
      "Platform Cybersecurity Readiness Index (CRI) Berbasis Website Untuk Pelajar SMA/SMK",
    role: "Full Stack Developer",
    period: "Jan 2026 – Jun 2026",
    src: `${BASE_PATH}/pa2-cybersecurity-readiness-index/pa2.jpeg`,
    screenshots: [`${BASE_PATH}/pa2-cybersecurity-readiness-index/pa2.jpeg`],
    stack: ["Next.js", "Python", "Database Design"],
    summary:
      "A web platform that evaluates the cybersecurity awareness of high school and vocational students through interactive assessments.",
    highlights: [
      "Developed a web-based CRI platform using Next.js (frontend) and Python (backend) to evaluate the cybersecurity awareness of high school students.",
      "Designed an interactive, responsive assessment interface in Next.js that dynamically presents cybersecurity questionnaires and scenarios.",
      "Built the backend scoring engine in Python to process student responses, calculate readiness metrics, and generate instant evaluation reports.",
      "Managed the database architecture to securely store student profiles, assessment histories, and test scores for cybersecurity literacy analysis.",
    ],
  }),

  defineProject({
    id: "haproxy-mongodb",
    category: "Academic Project – Course Project",
    title: "Distributed Lab Equipment Lending System",
    fullTitle:
      "Implementasi Sistem Terdistribusi Menggunakan HAProxy Load Balancer dan MongoDB Replica Set Pada Aplikasi Peminjaman Alat Praktikum Jaringan",
    role: "Backend & Distributed Systems Developer",
    period: "Dec 2025 – Jan 2026",
    src: COVERS.haproxy,
    screenshots: [],
    stack: ["HAProxy", "MongoDB Replica Set", "Backend API"],
    summary:
      "A highly available network lab equipment lending application built on a load-balanced, replicated backend.",
    highlights: [
      "Developed a web-based Network Lab Equipment Lending Application.",
      "Configured HAProxy load balancing and a MongoDB Replica Set for high availability and failover.",
      "Integrated backend services and tested system stability under concurrent requests and node failures.",
    ],
  }),

  defineProject({
    id: "ansible-infra",
    category: "Academic Project – Course Project",
    title: "Automated Server Infrastructure with Ansible",
    fullTitle:
      "Penerapan DNS, Web Server, Load Balancer dan Multi-Domain Mail Server Menggunakan Ansible",
    role: "System & Network Infrastructure Engineer",
    period: "Dec 2025 – Jan 2026",
    src: COVERS.ansible,
    screenshots: [],
    stack: ["Ansible", "Linux", "DNS", "Web Server", "Load Balancer", "Mail Server"],
    summary:
      "Automated deployment of a distributed service stack — DNS, web, load balancing, and multi-domain mail — across virtual machines.",
    highlights: [
      "Automated distributed server deployment and configuration using Ansible.",
      "Configured DNS, Web Server, Load Balancer, and a multi-domain Mail Server.",
      "Implemented traffic distribution and cross-domain email communication.",
      "Tested service connectivity, load balancing, and mail routing across virtual machines.",
    ],
  }),

  defineProject({
    id: "task-management",
    category: "Academic Project – Course Project",
    title: "Task Management System",
    role: "Web Developer",
    period: "Dec 2025 – Jan 2026",
    src: COVERS.task,
    screenshots: [],
    stack: ["Web App", "Frontend", "Backend"],
    summary:
      "A web-based system to organize, manage, and monitor tasks and their progress.",
    highlights: [
      "Developed a web-based Task Management System to organize, manage, and monitor tasks efficiently.",
      "Designed a responsive and user-friendly interface to simplify task management and improve user experience.",
      "Implemented task creation, updating, and progress tracking features to support effective workflow management.",
      "Integrated frontend and backend functionality to ensure smooth application performance and reliable data management.",
    ],
  }),

  defineProject({
    id: "toba-culinary",
    category: "Academic Project – Final Project I",
    title: "Toba Batak Culinary Website",
    role: "Web Developer",
    period: "Jan 2025 – Jun 2025",
    src: `${BASE_PATH}/pa1-website-kuliner-batak-toba/pa1.jpeg`,
    screenshots: [`${BASE_PATH}/pa1-website-kuliner-batak-toba/pa1.jpeg`],
    stack: ["WordPress", "CMS", "Responsive Design"],
    summary:
      "A culinary directory platform showcasing traditional dishes and food destinations across the Toba region.",
    highlights: [
      "Developed a culinary directory platform showcasing traditional dishes and food destinations across the Toba region.",
      "Built an interactive catalog featuring Toba Batak cuisine, restaurant profiles, and pricing information.",
      "Implemented search and location-based filtering to help users discover local culinary destinations.",
      "Designed a responsive interface for seamless browsing across mobile and desktop devices.",
      "Managed and optimized the CMS for efficient content updates and culinary recommendations.",
    ],
  }),
];

export default projects;
