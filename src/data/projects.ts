export type FlowStage = { label: string; nodes: string[] };

export type Shot = {
  src: string;
  width: number;
  height: number;
  label: string;
  alt: string;
  /** Shown next to the image, e.g. to say that a screen is only a concept. */
  note?: string;
};

export type Project = {
  slug: string;
  /** The rest of the site is monochrome. Colour always means a project. */
  color: { background: string; text: string };
  title: string;
  /** One line under the title. */
  tagline: string;
  category: string;
  kind: string;
  role: string;
  period: string;
  summary: string;
  contributions: string[];
  decisions?: { title: string; body: string }[];
  stack: string[];
  flow: FlowStage[];
  shots: Shot[];
  /** Said on the project page when there is no screenshot yet. */
  missingShots?: string;
  live?: string;
  github?: string;
};

const TEST_DATA = "Test data. The interface is in Indonesian.";
const CONCEPT = "UI concept, not a screenshot. Result figures are left blank on purpose.";

/** The first six are shown in full on the home page, the rest as an index. */
export const projects: Project[] = [
  {
    slug: "cybersecurity-readiness-index",
    color: { background: "#1B46D1", text: "#FFFFFF" },
    title: "Cybersecurity Readiness Index",
    tagline: "Measures how ready someone is for cyber threats, with question writing assisted by a fine-tuned LLM.",
    category: "Cybersecurity and AI",
    kind: "Undergraduate thesis, in progress",
    role: "Project manager, full stack developer and AI",
    period: "Jul 2026 – Feb 2027",
    summary:
      "A web-based Cybersecurity Readiness Index system designed to evaluate cybersecurity readiness through structured assessments and AI-assisted analysis.",
    contributions: [
      "Coordinate the team across planning, task distribution, progress monitoring, and delivery.",
      "Built the web system with Laravel and MariaDB/MySQL to manage evaluation data.",
      "Implemented authentication and role-based access for three roles: Admin, Operator, and Respondent.",
      "Fine-tuned Qwen3 1.7B with QLoRA on about 1,000 examples to draft domains, indicators, and questions for the assessment.",
      "Connected the model to a bank of journal sources, so each suggestion can cite where it comes from.",
      "Built a recommendation pipeline that maps questions to readiness indicators and domains.",
    ],
    decisions: [
      {
        title: "AI proposes, experts decide",
        body: "The model can suggest a new domain, indicator, or question based on journal sources. Every suggestion still goes through expert validation before it is used.",
      },
      {
        title: "A small model, trained for one job",
        body: "Qwen3 1.7B is small enough to run on a laptop with Ollama. It was fine-tuned only to write assessment material, and it never calculates a respondent's score.",
      },
      {
        title: "One result, six domains",
        body: "Respondents answer on a 1 to 5 scale. The system returns an index from 0 to 100 and a score per domain, so the result shows which habit needs work.",
      },
      {
        title: "Three roles, three workspaces",
        body: "Admins manage users and instruments, operators monitor completion, and respondents only see their own assessment and result.",
      },
    ],
    stack: ["Laravel", "PHP", "MySQL", "Qwen", "QLoRA", "Ollama", "RBAC"],
    flow: [
      { label: "People", nodes: ["Respondent", "Operator", "Admin"] },
      { label: "Laravel application", nodes: ["Sign-in and roles", "Assessment and scoring", "Instrument versions"] },
      { label: "Behind it", nodes: ["Fine-tuned Qwen3", "Journal sources", "Expert validation", "MariaDB/MySQL"] },
    ],
    shots: [
      { src: "/images/cri/admin.webp", width: 1289, height: 900, label: "Admin", alt: "Admin dashboard with the overall readiness index, user totals, and a gauge of the score", note: TEST_DATA },
      { src: "/images/cri/operator.webp", width: 903, height: 1030, label: "Operator", alt: "Operator dashboard showing assessment completion and average score per domain", note: TEST_DATA },
      { src: "/images/cri/respondent.webp", width: 903, height: 1215, label: "Respondent", alt: "Respondent page with assessment instructions and the 1 to 5 answer scale", note: TEST_DATA },
      { src: "/images/cri/ai.webp", width: 903, height: 872, label: "AI suggestions", alt: "AI assistant for drafting a new domain, indicator, or question from journal sources", note: TEST_DATA },
      { src: "/images/cri/result.webp", width: 903, height: 1160, label: "Result", alt: "Respondent result page with the readiness category and comparison to averages", note: TEST_DATA },
      { src: "/images/cri/landing.webp", width: 1329, height: 880, label: "Public site", alt: "Public landing page of the Cybersecurity Readiness Index", note: "The interface is in Indonesian." },
    ],
  },
  {
    slug: "aegis-x",
    color: { background: "#FF5A36", text: "#050505" },
    title: "AEGIS-X",
    tagline: "A security operations platform that detects, explains, and responds.",
    category: "Security operations and AI",
    kind: "Technical project",
    role: "Full-stack and security engineer",
    period: "Jan – Mar 2026",
    summary:
      "An end-to-end Security Operations Center platform designed to support real-time threat detection, investigation, and automated incident response.",
    contributions: [
      "Built the platform with Next.js, Python FastAPI, and Go, integrated with Wazuh SIEM/XDR for detection across multiple endpoints.",
      "Integrated an LLM as an AI Security Analyst that reads log findings, explains the attack vector, and recommends mitigations.",
      "Wrote Sigma Rules and mapped alerts to MITRE ATT&CK to standardize investigation.",
      "Built an interactive attack graph with React Flow that links IPs, devices, and suspicious activity.",
      "Designed response playbooks, such as automated IP blocking, on top of PostgreSQL, OpenSearch, and Docker.",
    ],
    stack: ["Next.js", "React Flow", "FastAPI", "Python", "Go", "LLM", "Wazuh SIEM/XDR", "Sigma Rules", "MITRE ATT&CK", "Detection Engineering", "PostgreSQL", "OpenSearch", "Docker"],
    flow: [
      { label: "Collect", nodes: ["Endpoints", "Wazuh SIEM/XDR"] },
      { label: "Detect", nodes: ["Sigma Rules", "MITRE ATT&CK mapping"] },
      { label: "Investigate", nodes: ["AI Security Analyst", "Attack graph"] },
      { label: "Respond", nodes: ["Playbooks", "Automated IP blocking"] },
    ],
    shots: [
      { src: "/images/aegis-x/ui-concept.webp", width: 1666, height: 1008, label: "UI concept", alt: "Concept design of the AEGIS-X dashboard with all figures removed", note: "UI concept, not a screenshot. Figures are left blank on purpose." },
    ],
  },
  {
    slug: "kawalriset",
    color: { background: "#FFD62E", text: "#050505" },
    title: "KAWALRISET",
    tagline: "Checks whether a citation really supports the claim it is attached to.",
    category: "AI and research technology",
    kind: "Google Developer Hackathon",
    role: "Full-stack and AI developer",
    period: "Nov – Dec 2026",
    summary: "An evidence-driven academic citation verification and revision intelligence platform.",
    contributions: [
      "Developed a verification pipeline that compares academic claims with the source literature and flags unsupported or misattributed references.",
      "Built revision features that track manuscript edits, evaluate argument consistency, and return structured feedback.",
      "Combined LLM document analysis with structured text parsing to extract bibliographic metadata and supporting evidence.",
      "Built the web interface and backend API for uploads, verification results, and source traceability.",
    ],
    stack: ["LLM", "Document parsing", "RESTful API"],
    flow: [
      { label: "Upload", nodes: ["Manuscript"] },
      { label: "Read", nodes: ["Text parsing", "Bibliographic metadata"] },
      { label: "Compare", nodes: ["Claim against source"] },
      { label: "Flag", nodes: ["Unsupported claims", "Misattributed references"] },
      { label: "Revise", nodes: ["Structured feedback", "Traceable evidence"] },
    ],
    shots: [
      { src: "/images/kawalriset/results.webp", width: 1508, height: 496, label: "Results", alt: "Concept design of the verification results page with counts for valid, unverified, and unsupported sources left blank", note: CONCEPT },
      { src: "/images/kawalriset/revision.webp", width: 1512, height: 472, label: "Revision", alt: "Concept design of the revision page comparing two manuscript versions next to suggestions", note: CONCEPT },
      { src: "/images/kawalriset/verify.webp", width: 1512, height: 492, label: "Upload", alt: "Concept design of the upload page with the three verification steps", note: CONCEPT },
    ],
  },
  {
    slug: "projectam",
    color: { background: "#D6CFFF", text: "#050505" },
    title: "Projectam",
    tagline: "Project and task management for teams, tested from database rule to browser click.",
    category: "Full-stack engineering",
    kind: "Technical project",
    role: "Full stack developer",
    period: "Dec 2026",
    summary: "A full-stack team project and task management application with board, table, and calendar views.",
    contributions: [
      "Developed the application with Next.js, TypeScript, PostgreSQL, and Prisma.",
      "Implemented email, Google, and GitHub sign-in with server-side access control for admins, owners, and members.",
      "Enforced sequential task status changes and handled concurrent updates with database transactions.",
      "Applied CSRF checks, a Content Security Policy, rate limiting, and content-based file validation.",
      "Wrote unit, integration, and end-to-end tests with Vitest and Playwright, and set up GitHub Actions.",
    ],
    decisions: [
      {
        title: "Sessions live in the database",
        body: "Password and social sign-in share one session store. When a role changes or a user is removed, it applies on the next request.",
      },
      {
        title: "The browser is not trusted",
        body: "Forms and API routes use the same Zod schema, and the server validates again. Permissions are checked before any data is read or changed.",
      },
      {
        title: "One change, one transaction",
        body: "A task update, its history, and its notification are saved together or not at all.",
      },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "Vitest", "Playwright", "GitHub Actions"],
    flow: [
      { label: "Browser", nodes: ["Pages", "Forms and board"] },
      { label: "Next.js server", nodes: ["Session check", "Zod validation"] },
      { label: "Rules", nodes: ["Business logic", "Permissions"] },
      { label: "Data", nodes: ["Prisma", "PostgreSQL"] },
    ],
    shots: [
      { src: "/images/projectam/board.webp", width: 1440, height: 900, label: "Board", alt: "Projectam board with tasks grouped by status", note: "Demo data." },
      { src: "/images/projectam/calendar.webp", width: 1440, height: 900, label: "Calendar", alt: "Projectam calendar with task due dates", note: "Demo data." },
      { src: "/images/projectam/dashboard.webp", width: 1440, height: 2040, label: "Dashboard", alt: "Projectam dashboard with project progress", note: "Demo data." },
    ],
  },
  {
    slug: "beritaindo",
    color: { background: "#8CCBFF", text: "#050505" },
    title: "BeritaIndo",
    tagline: "News from five Indonesian publishers in one reader.",
    category: "Frontend engineering",
    kind: "Technical project",
    role: "Frontend developer",
    period: "Dec 2026",
    summary: "A responsive Indonesian news portal integrating news content from multiple publishers.",
    contributions: [
      "Built the responsive interface from a Figma design with React, TypeScript, Vite, and Tailwind CSS.",
      "Combined news from five publishers across eight categories, with date sorting and duplicate removal.",
      "Made data loading resilient with timeouts, retries, a backup API, and in-memory caching.",
      "Implemented search, bookmarks, dark mode, and separate loading, empty, and error states.",
    ],
    stack: ["React.js", "TypeScript", "Vite", "Tailwind CSS"],
    flow: [
      { label: "Sources", nodes: ["Five publishers", "Backup API"] },
      { label: "Fetch", nodes: ["Timeouts and retries", "In-memory cache"] },
      { label: "Prepare", nodes: ["Date sorting", "Duplicate removal"] },
      { label: "Read", nodes: ["Categories and search", "Bookmarks"] },
    ],
    shots: [
      { src: "/images/beritaindo/home.webp", width: 1280, height: 809, label: "Home", alt: "BeritaIndo home page with the latest headlines" },
      { src: "/images/beritaindo/category.webp", width: 1280, height: 809, label: "Category", alt: "BeritaIndo economy category page with a list of articles" },
    ],
    live: "https://beritaindo.vercel.app",
  },
  {
    slug: "taskflow",
    color: { background: "#FF9ECF", text: "#050505" },
    title: "TaskFlow",
    tagline: "Team tasks with an AI assistant that answers from the real task data.",
    category: "Full-stack engineering and AI",
    kind: "Technical project",
    role: "Full stack developer",
    period: "Dec 2026",
    summary: "A task management application for teams, with a dashboard, a board, and an AI assistant that answers questions about the tasks.",
    contributions: [
      "Built the frontend with Next.js and TypeScript, and the REST API with Python, FastAPI, SQLAlchemy, and PostgreSQL.",
      "Created an AI assistant with Gemini function calling that answers through read-only queries.",
      "Added a task table, a drag-and-drop board, quick search, deadline alerts, and a team workload dashboard.",
      "Secured sign-in with JWT in HttpOnly cookies, Argon2 password hashing, and rate limits.",
      "Wrote API tests with pytest, and documented the API with an ERD and a Postman collection.",
    ],
    decisions: [
      {
        title: "The model never touches the database",
        body: "Gemini only chooses one of three read-only functions. The backend checks the parameters, runs the query, and returns the result.",
      },
      {
        title: "Answers lead to the task",
        body: "The backend matches the titles in an answer with the query result, so every task it names opens with one click.",
      },
      {
        title: "Scripts cannot read the token",
        body: "The Next.js server keeps the JWT in an HttpOnly cookie, and refuses changes that another website asks for.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "FastAPI", "Python", "PostgreSQL", "SQLAlchemy", "Gemini API", "pytest"],
    flow: [
      { label: "Browser", nodes: ["Dashboard and board", "AI chat"] },
      { label: "Next.js server", nodes: ["Session cookie", "Origin check"] },
      { label: "FastAPI", nodes: ["JWT and validation", "Assistant functions"] },
      { label: "Data", nodes: ["SQLAlchemy", "PostgreSQL"] },
    ],
    shots: [
      { src: "/images/taskflow/dashboard.webp", width: 1440, height: 1431, label: "Dashboard", alt: "TaskFlow dashboard with task counts, deadlines by day, and team workload", note: "Demo data." },
      { src: "/images/taskflow/board.webp", width: 1440, height: 1087, label: "Board", alt: "TaskFlow board with tasks in todo, in progress, and done", note: "Demo data." },
      { src: "/images/taskflow/assistant.webp", width: 1440, height: 900, label: "AI assistant", alt: "TaskFlow AI assistant naming the overdue task and who works on it", note: "Demo data." },
      { src: "/images/taskflow/table.webp", width: 1440, height: 900, label: "Table", alt: "TaskFlow task table with status, deadline, and assignee", note: "Demo data." },
    ],
  },
  {
    slug: "cri-student-platform",
    color: { background: "#16B8A6", text: "#050505" },
    title: "CRI Platform for Students",
    tagline: "A cybersecurity awareness assessment for high school and vocational students.",
    category: "Cybersecurity and education",
    kind: "Final Project II",
    role: "Project manager and full stack developer",
    period: "Jan – Jun 2026",
    summary: "A web platform that evaluates the cybersecurity awareness of SMA/SMK students through interactive assessments.",
    contributions: [
      "Managed planning and milestones to deliver the platform on schedule.",
      "Developed the platform with a Next.js frontend and a Python backend.",
      "Designed a responsive assessment interface that presents questionnaires and scenarios.",
      "Built the scoring engine that calculates readiness and generates an instant report.",
      "Managed the database design for student profiles, assessment history, and scores.",
    ],
    stack: ["Next.js", "Python"],
    flow: [
      { label: "Student", nodes: ["Questionnaire", "Scenarios"] },
      { label: "Next.js", nodes: ["Assessment interface"] },
      { label: "Python", nodes: ["Scoring engine", "Database"] },
      { label: "Result", nodes: ["Instant report"] },
    ],
    shots: [],
    missingShots: "No screenshot published yet. The diagram shows how the platform works.",
  },
  {
    slug: "lab-equipment-lending",
    color: { background: "#37C871", text: "#050505" },
    title: "Distributed Lab Equipment Lending",
    tagline: "A lending app that keeps working when a server stops.",
    category: "Distributed systems",
    kind: "Course project",
    role: "Backend and distributed systems developer",
    period: "Dec 2025 – Jan 2026",
    summary: "A highly available network lab equipment lending application with a load-balanced, replicated backend.",
    contributions: [
      "Developed the web-based lending application for network lab equipment.",
      "Configured HAProxy load balancing and a MongoDB Replica Set for high availability and failover.",
      "Integrated the backend services and tested stability under concurrent requests and node failures.",
    ],
    stack: ["HAProxy", "MongoDB", "Distributed Systems"],
    flow: [
      { label: "Visitors", nodes: ["Concurrent requests"] },
      { label: "Load balancer", nodes: ["HAProxy"] },
      { label: "Application", nodes: ["Backend services"] },
      { label: "Data", nodes: ["Primary", "Secondaries"] },
    ],
    shots: [],
    missingShots: "No screenshot published yet. Try the failover model on the home page.",
  },
  {
    slug: "network-infrastructure-automation",
    color: { background: "#FF9F45", text: "#050505" },
    title: "Network Infrastructure Automation",
    tagline: "DNS, web, load balancing, and mail servers configured by one set of playbooks.",
    category: "Infrastructure",
    kind: "Course project",
    role: "System and network infrastructure engineer",
    period: "Dec 2025 – Jan 2026",
    summary: "Automated deployment of DNS, web, load balancing, and multi-domain mail services across virtual machines.",
    contributions: [
      "Automated server deployment and configuration with Ansible.",
      "Configured DNS, a web server, a load balancer, and a multi-domain mail server.",
      "Implemented traffic distribution and email between domains.",
      "Tested connectivity, load balancing, and mail routing across virtual machines.",
    ],
    stack: ["Ansible", "Linux"],
    flow: [
      { label: "Control", nodes: ["Ansible playbooks"] },
      { label: "Virtual machines", nodes: ["DNS", "Load balancer", "Web server", "Mail server"] },
      { label: "Checked", nodes: ["Traffic distribution", "Mail between domains"] },
    ],
    shots: [],
    missingShots: "This project has no user interface. The diagram shows what the playbooks configure.",
  },
  {
    slug: "toba-batak-culinary",
    color: { background: "#C3202B", text: "#FFFFFF" },
    title: "Toba Batak Culinary",
    tagline: "A directory of traditional dishes and the restaurants that serve them.",
    category: "Full-stack development and digital culture",
    kind: "Final Project I",
    role: "Project manager and full stack developer",
    period: "Jan – Jun 2025",
    summary: "A culinary directory of traditional dishes and food destinations across the Toba region.",
    contributions: [
      "Led the team from planning to delivery, including task distribution and timelines.",
      "Built an interactive catalog with Toba Batak dishes, restaurant profiles, and prices.",
      "Implemented search and location filters to help visitors find a place to eat.",
      "Designed a responsive interface and managed the CMS for content updates.",
    ],
    stack: ["WordPress"],
    flow: [
      { label: "Content", nodes: ["Dishes", "Restaurants", "Prices"] },
      { label: "WordPress", nodes: ["CMS", "Catalog"] },
      { label: "Visitor", nodes: ["Search", "Location filter"] },
    ],
    shots: [],
    missingShots: "No screenshot published yet. The diagram shows how the directory is organized.",
  },
];

export const featured = projects.slice(0, 6);
export const findProject = (slug: string) => projects.find((p) => p.slug === slug);
export const projectHref = (p: Pick<Project, "slug">) => `/projects/${p.slug}`;
export const projectColors = (p: Pick<Project, "color">) =>
  ({ "--project": p.color.background, "--on-project": p.color.text }) as React.CSSProperties;
