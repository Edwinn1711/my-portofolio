export const biography = [
  "I am a Diploma III Computer Technology student at Del Institute of Technology with a strong interest in software development, cybersecurity, data science, and technology-driven problem-solving.",
  "I have experience developing full-stack applications, designing system architectures, integrating artificial intelligence, and building cybersecurity platforms.",
  "Beyond development, I have served as Project Manager and Full Stack Developer across multiple team projects, coordinating technical execution and collaboration.",
];

export const dimensions = [
  { title: "Software engineering", body: "Building modern applications and reliable digital systems.", slug: "projectam" },
  { title: "Cybersecurity", body: "Exploring security monitoring, threat detection, and incident response.", slug: "aegis-x" },
  { title: "Artificial intelligence", body: "Integrating LLM technologies into intelligent applications.", slug: "kawalriset" },
  { title: "Distributed systems", body: "Designing infrastructure, high availability, and scalable architectures.", slug: "lab-equipment-lending" },
];

export const skillGroups = [
  { name: "Programming", items: ["Python", "Go", "PHP", "JavaScript", "TypeScript", "C", "C++", "C#", "Dart"] },
  { name: "Frontend and frameworks", items: ["Next.js", "React.js", "Laravel", "FastAPI", "Node.js", "Tailwind CSS", "WordPress", "Flutter", "HTML", "CSS", "Vite", "Prisma"] },
  { name: "Database", items: ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "OpenSearch"] },
  { name: "Cybersecurity and AI", items: ["Wazuh SIEM/XDR", "Sigma Rules", "MITRE ATT&CK", "Detection Engineering", "Qwen", "Machine Learning"] },
  { name: "Infrastructure and testing", items: ["Docker", "Linux", "Ansible", "HAProxy", "Git", "GitHub", "GitHub Actions", "Vitest", "Playwright"] },
  { name: "Data", items: ["Pandas", "NumPy", "R", "Excel", "Google Colab", "Looker Studio"] },
  { name: "Concepts", items: ["System Design", "OOP", "RESTful API", "RBAC", "Agile Development", "Distributed Systems"] },
];

/** Certificate numbers and signatures are blurred in the files. */
export const courses = [
  { title: "HCIA-openEuler V2.0", issuer: "Huawei ICT Academy", date: "Dec 2026", image: "/images/certificates/hcia-openeuler.webp", width: 1100, height: 1556 },
  { title: "Operating System Basics and openEuler Practice", issuer: "Huawei ICT Academy", date: "Dec 2026", image: "/images/certificates/os-basics.webp", width: 1100, height: 1556 },
  { title: "Computer Networks V1.0", issuer: "Huawei ICT Academy", date: "Dec 2026", image: "/images/certificates/computer-networks.webp", width: 1100, height: 1556 },
  { title: "HCIA-Security V4.0", issuer: "Huawei ICT Academy", date: "Nov 2026", image: "/images/certificates/hcia-security.webp", width: 1100, height: 1556 },
  { title: "HCIA-Datacom V1.0", issuer: "Huawei ICT Academy", date: "Nov 2025", image: "/images/certificates/hcia-datacom.webp", width: 1100, height: 1556 },
  { title: "HCIA-Storage V5.0", issuer: "Huawei ICT Academy", date: "Oct 2025", image: "/images/certificates/hcia-storage.webp", width: 1100, height: 1556 },
  { title: "AI Fluency: Framework and Foundations", issuer: "Claude Academy", date: "Dec 2026", image: "/images/certificates/ai-fluency.webp", width: 1500, height: 1021 },
  { title: "AWS Cloud Practitioner Essentials", issuer: "Amazon Web Services", date: "Dec 2026", image: "/images/certificates/aws.webp", width: 1500, height: 1159 },
  { title: "Introduction to Linux (LFS101)", issuer: "The Linux Foundation", date: "Dec 2026", image: "/images/certificates/linux.webp", width: 1500, height: 1162 },
];

/** Months are counted from January 2024. `end: null` means it is still running. */
const at = (year: number, month: number) => (year - 2024) * 12 + (month - 1);
export const JOURNEY_START = at(2024, 9);
export const JOURNEY_END = at(2027, 6);

export type JourneyItem = {
  title: string;
  place: string;
  dates: string;
  start: number;
  end: number | null;
  strong?: boolean;
};

export const journey: JourneyItem[] = [
  { title: "Diploma III, Computer Technology", place: "Del Institute of Technology", dates: "Third year, in progress", start: JOURNEY_START, end: null },
  { title: "Member, HIMATEK", place: "Computer Technology Student Association", dates: "Oct 2024 – Oct 2025", start: at(2024, 10), end: at(2025, 11) },
  { title: "Student mentor", place: "IT Del Student Leadership Program", dates: "Aug 2025 – Jun 2026", start: at(2025, 8), end: at(2026, 7) },
  { title: "Member, Sports Department (Depol)", place: "IT Del", dates: "Feb 2026 – Present", start: at(2026, 2), end: null },
  { title: "Third place, Huawei ICT Competition", place: "Indonesia national level, Computing Track", dates: "2026 – 2027", start: at(2026, 1), end: JOURNEY_END, strong: true },
];

export const softSkills = ["Project management", "Leadership", "Teamwork", "Communication", "Problem solving", "Critical thinking", "Analytical thinking", "Adaptability", "Collaboration"];

export type Photo = { src: string; width: number; height: number; caption: string; date?: string; alt: string };

/** Newest first, as far as the dates are known. Names and numbers of other people are blurred in the files. */
export const photos: Photo[] = [
  { src: "/images/about/thesis.webp", width: 1200, height: 900, caption: "Presenting the thesis", date: "2026", alt: "Devin pointing at a screen that shows the Cybersecurity Readiness Index thesis title" },
  { src: "/images/about/medal.webp", width: 660, height: 880, caption: "Student mentor, Abang Kakak Asuh", date: "Oct 2026", alt: "Devin wearing a medal and holding a Student Leadership Program certificate" },
  { src: "/images/about/certificate.webp", width: 1500, height: 825, caption: "Student Leadership Program certificate for Abang Kakak Asuh mentors", date: "Oct 2026", alt: "Gold Student Leadership medal lying on a certificate made out to Devin Edwin F. Siahaan" },
  { src: "/images/about/mentor.webp", width: 825, height: 1100, caption: "The certificate, medal, and group photo", date: "Oct 2026", alt: "Student Leadership Program certificate for Devin Edwin F. Siahaan with a gold medal and a printed group photo on top" },
  { src: "/images/about/report.webp", width: 900, height: 960, caption: "With a friend and a finished report", alt: "Two students sitting by their computers, one of them holding a blue project report" },
  { src: "/images/about/depol.webp", width: 1500, height: 957, caption: "Sports Department (Depol) at KM Cup", date: "2026", alt: "The Sports Department of IT Del in grey shirts, chins in their hands, in front of the KM Cup banner at night" },
  { src: "/images/about/esport.webp", width: 600, height: 800, caption: "Third place, E-sport Funmatch", date: "Jan 2026", alt: "Devin in a black hoodie holding the E-sport Funmatch third place certificate, given to Tim Enem" },
  { src: "/images/about/depol-closing.webp", width: 1500, height: 991, caption: "The Depol team on KM Cup closing night", date: "2026", alt: "The Sports Department of IT Del pointing at the camera in front of the KM Cup 2026 banner" },
  { src: "/images/about/amphitheatre.webp", width: 825, height: 1100, caption: "The open-air theatre", alt: "Devin in profile, fixing a collar, with curved stone steps behind" },
  { src: "/images/about/students.webp", width: 1370, height: 1070, caption: "With fellow students", alt: "Fourteen students in department shirts, posing under trees by the water" },
  { src: "/images/about/himatek-team.webp", width: 1500, height: 1100, caption: "With HIMATEK, the Computer Technology Student Association", alt: "Twelve students in navy IT Del blazers, posing with raised fingers in a campus hall" },
  { src: "/images/about/seat.webp", width: 660, height: 950, caption: "Best seat in the house", alt: "Devin smiling on a blue chair between tall stacks of chairs" },
  { src: "/images/about/himatek-fountain.webp", width: 1420, height: 930, caption: "HIMATEK after cleaning the campus fountain", alt: "A large group of students in white IT Del polo shirts with brooms, brushes, and a bucket in the campus fountain" },
  { src: "/images/about/fountain.webp", width: 735, height: 980, caption: "The campus fountain", alt: "Devin in an IT Del blazer in front of a round fountain with stone pillars" },
  { src: "/images/about/himatek-match.webp", width: 1331, height: 1100, caption: "HIMATEK and HIMATIF at a night match", alt: "A crowd of students in association shirts, seen from behind, facing a floodlit sports court with flags" },
  { src: "/images/about/christmas.webp", width: 897, height: 1100, caption: "At Christmas", alt: "Two people side by side in front of a brick wall, one of them in a Santa hat" },
  { src: "/images/about/himatek-fountain-smiles.webp", width: 1420, height: 900, caption: "One more with the brooms, HIMATEK", alt: "The same group of students laughing in the fountain, holding up brooms and a bucket" },
  { src: "/images/about/fields.webp", width: 720, height: 960, caption: "Above the fields", alt: "Devin on a wooden deck above green fields, pointing at the camera" },
  { src: "/images/about/campus.webp", width: 1078, height: 840, caption: "At the gate of IT Del", alt: "Devin in a white IT Del polo shirt and cap in front of the Institut Teknologi Del sign" },
  { src: "/images/about/inauguration.webp", width: 1280, height: 860, caption: "Inauguration day with my family", date: "Sep 2024", alt: "Selfie of three people in the IT Del hall, with the campus flags and flowers behind them" },
];
