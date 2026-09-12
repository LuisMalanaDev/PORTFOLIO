export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  client?: string;
  tagline: string;
  description: string;
  category: "Web & Mobile App" | "IT Systems" | "Public Sector" | "Data & Inventory";
  tags: string[];
  featured: boolean;
  liveUrl?: string;
  githubUrl?: string;
  imageUrl: string;
  metrics: string;
  highlights: string[];
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level: string;
    icon: string;
    highlight?: boolean;
  }[];
}

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  deliverables: string[];
  technologies: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  type: "Current Role" | "Internship" | "Freelance" | "Technical Work" | "Education";
  description?: string;
  bullets: string[];
}

export const RESUME_INFO = {
  fullName: "Luis Liam T. Malana",
  shortName: "Liam Malana",
  title: "Information Technology Professional",
  currentRole: "IT Support Specialist, Data Encoder & Front-End Developer",
  currentWorkplace: "City Government of Lucena",
  tagline: "BSIT graduate and active IT professional at the City Government of Lucena. Experienced in responsive front-end development, IT hardware/software support, and municipal data management.",
  summary: "Information Technology graduate experienced in front-end web development, hardware/software troubleshooting, and high-accuracy data operations across local government (City of Lucena) and law enforcement systems (QPPO).",
  location: "Lucena City, Quezon, Philippines",
  phone: "+ (63) 977705053",
  email: "liammalana12@gmail.com",
  education: {
    degree: "BS in Information Technology",
    school: "Dalubhasaan ng Lungsod ng Lucena",
    period: "2022 – 2026",
    location: "Lucena City, Quezon",
  },
  socialLinks: {
    github: "https://github.com/LuisMalanaDev",
    linkedin: "https://linkedin.com",
    email: "liammalana12@gmail.com",
    phone: "tel:+63977705053",
  },
  resumeUrl: "/Luis_Liam_Malana_Resume.pdf",
};

export const WORK_EXPERIENCES: ExperienceItem[] = [
  {
    role: "IT Support Specialist, Data Encoder & Front-End Developer",
    company: "City Government of Lucena (LGU Lucena)",
    location: "Lucena City, Quezon",
    period: "Present",
    current: true,
    type: "Current Role",
    bullets: [
      "Develop responsive front-end web interfaces and digital forms for city government services.",
      "Execute high-accuracy municipal record encoding and digital document archiving.",
      "Provide hardware/software troubleshooting, diagnostics, and repairs for office workstations.",
    ],
  },
  {
    role: "IT Support Intern",
    company: "Quezon Provincial Police Office (QPPO)",
    location: "Lucena City, Quezon",
    period: "Feb 2026 - May 2026",
    type: "Internship",
    bullets: [
      "Participated in developing and deploying the Live Mobile Patrol Monitoring System.",
      "Diagnosed and resolved computer performance, software errors, and hardware repairs.",
      "Maintained accurate technical records and reporting using Microsoft Excel and Word.",
    ],
  },
  {
    role: "System Tester / Analyst",
    company: "System Quality & Evaluation Services",
    location: "Lucena City, Quezon",
    period: "Jan 2025 - Dec 2025",
    type: "Technical Work",
    bullets: [
      "Evaluated web applications to verify functionality and ensure all features operated correctly.",
      "Logged and documented test results, bugs, and system improvements for developers.",
      "Validated user requirements to confirm system readiness prior to release.",
    ],
  },
  {
    role: "Data Entry & Inventory Records Assistant",
    company: "Freelance Client Support",
    location: "Lucena City, Quezon",
    period: "March 2024 - Jan 2025",
    type: "Freelance",
    bullets: [
      "Recorded daily sales and inventory transactions with zero reporting discrepancies.",
      "Conducted stock audits and reconciled physical inventory against Excel records.",
      "Created organized business documentation and summary spreadsheets.",
    ],
  },
  {
    role: "Basic Web Development Experience",
    company: "Front-End Practice & Interface Design",
    location: "Lucena City, Quezon",
    period: "July 2023 - Nov 2025",
    type: "Technical Work",
    bullets: [
      "Designed and styled responsive web pages using HTML, CSS, and modern web standards.",
      "Implemented mobile-friendly layouts adhering to responsive UI principles.",
    ],
  },
  {
    role: "BS in Information Technology",
    company: "Dalubhasaan ng Lungsod ng Lucena",
    location: "Lucena City, Quezon",
    period: "2022 – 2026",
    type: "Education",
    bullets: [
      "Led requirements analysis and assisted development of RealtyFlow capstone project.",
      "Prepared technical documentation, project chapters, and research presentations.",
    ],
  },
];

export const REAL_PROJECTS: ProjectItem[] = [
  {
    id: "proj-1",
    title: "RealtyFlow — Real Estate Platform",
    slug: "realtyflow-ramaland",
    client: "Real Estate Company - Ramaland",
    tagline: "Web & Mobile Platform with Agent Monitoring & Asset Tracking",
    description: "Capstone project built for Ramaland. Led user requirements analysis and assisted in front-end/back-end development, debugging, and thesis documentation.",
    category: "Web & Mobile App",
    tags: ["React", "React Native", "Next.js", "TypeScript", "PostgreSQL"],
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200&auto=format&fit=crop",
    metrics: "Capstone Project • Ramaland",
    highlights: [
      "Led system requirements analysis and operational workflow planning",
      "Assisted front-end and back-end integration, debugging, and user testing",
      "Authored thesis documentation and technical defense reports",
    ],
  },
  {
    id: "proj-2",
    title: "Live Mobile Patrol Monitoring System",
    slug: "live-mobile-patrol-monitoring",
    client: "Quezon Provincial Police Office (QPPO)",
    tagline: "Real-time patrol tracking & dispatch deployment interface",
    description: "Assisted in the development and rollout of a live patrol monitoring system to improve police response times and dispatch efficiency across Quezon Province.",
    category: "IT Systems",
    tags: ["Real-Time Tracking", "Front-End UI", "IT Support", "QPPO"],
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=1200&auto=format&fit=crop",
    metrics: "Patrol Monitoring • QPPO",
    highlights: [
      "Assisted in testing and dispatcher workstation setup",
      "Maintained data records and incident logs in Excel and Word",
      "Provided 24/7 hardware and software support at headquarters",
    ],
  },
  {
    id: "proj-3",
    title: "City of Lucena Municipal Portal",
    slug: "lucena-city-encoding-portal",
    client: "City Government of Lucena",
    tagline: "Digital records, automated forms & data encoding system",
    description: "Web portal engineered for high-speed municipal data entry, error-free record encoding, and document archiving.",
    category: "Public Sector",
    tags: ["Next.js 16", "React 19", "Tailwind CSS", "Data Encoding"],
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
    metrics: "Zero-Error Municipal Encoding",
    highlights: [
      "Rapid keyboard-first intake forms for data encoders",
      "Input validation to prevent data entry discrepancies",
      "Automated spreadsheet export and digital filing integration",
    ],
  },
  {
    id: "proj-4",
    title: "Inventory & Sales Records Ledger",
    slug: "sales-inventory-records",
    client: "Retail Operations",
    tagline: "Daily transaction recording, stock audits & variance tracking",
    description: "Automated Excel ledger tracking daily sales, inventory levels, and stock reconciliation for retail operations.",
    category: "Data & Inventory",
    tags: ["Microsoft Excel", "Inventory Audits", "Data Records"],
    featured: false,
    imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop",
    metrics: "Verified Transaction Records",
    highlights: [
      "Recorded daily sales and verified inventory balances",
      "Audited discrepancies to prevent stock variance",
      "Generated concise Excel summary reports for management",
    ],
  },
  {
    id: "proj-5",
    title: "Personal Developer Portfolio",
    slug: "developer-portfolio",
    client: "Personal Project",
    tagline: "Modern minimal portfolio with React 19 and Next.js 16",
    description: "Full-stack personal portfolio showcasing skills, experience, and contact pipeline with live email forwarding.",
    category: "Web & Mobile App",
    tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS"],
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1200&auto=format&fit=crop",
    metrics: "Next.js 16 • React 19 • Vercel",
    highlights: [
      "Minimalist black and white design with clean typography",
      "Live email dispatching to liammalana12@gmail.com",
      "Fully responsive across mobile, tablet, and desktop",
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Web & Application Support",
    description: "Responsive web layouts and modern component frameworks.",
    skills: [
      { name: "React", level: "Proficient", icon: "Atom", highlight: true },
      { name: "React Native", level: "Proficient", icon: "Layers", highlight: true },
      { name: "HTML & CSS", level: "Expert", icon: "Code2", highlight: true },
      { name: "Next.js 16", level: "Proficient", icon: "Globe", highlight: true },
      { name: "TypeScript", level: "Proficient", icon: "Terminal", highlight: true },
      { name: "Tailwind CSS", level: "Proficient", icon: "Palette" },
      { name: "Responsive UI", level: "Expert", icon: "Eye", highlight: true },
      { name: "Web Layouts", level: "Expert", icon: "Box" },
    ],
  },
  {
    title: "Technical Support",
    description: "Hardware repair, computer diagnostics, and maintenance.",
    skills: [
      { name: "Software Troubleshooting", level: "Expert", icon: "Activity", highlight: true },
      { name: "Hardware Repair & Maintenance", level: "Expert", icon: "Cpu", highlight: true },
      { name: "Inventory Management", level: "Expert", icon: "Box", highlight: true },
      { name: "Record Keeping & Documentation", level: "Expert", icon: "ShieldCheck", highlight: true },
      { name: "Stock Organization", level: "Expert", icon: "Layers" },
      { name: "Inventory Reconciliation", level: "Expert", icon: "Settings", highlight: true },
      { name: "PC Speedup & Cleanup", level: "Expert", icon: "Zap" },
      { name: "Printer & Peripherals", level: "Expert", icon: "Server" },
    ],
  },
  {
    title: "IT Operations",
    description: "Data encoding, office applications, and digital records.",
    skills: [
      { name: "Microsoft Excel (Formulas)", level: "Expert", icon: "Code2", highlight: true },
      { name: "Microsoft Word", level: "Expert", icon: "FileText", highlight: true },
      { name: "Data Entry & Encoding", level: "Expert", icon: "Database", highlight: true },
      { name: "Documentation & Reporting", level: "Expert", icon: "Workflow", highlight: true },
      { name: "File Management", level: "Expert", icon: "Folder", highlight: true },
      { name: "User Account Setup", level: "Advanced", icon: "Users" },
    ],
  },
  {
    title: "Testing & Collaboration",
    description: "System testing, requirements check, and communication.",
    skills: [
      { name: "System Testing & QA", level: "Advanced", icon: "CheckSquare", highlight: true },
      { name: "Requirements Validation", level: "Advanced", icon: "FileCheck", highlight: true },
      { name: "Team Collaboration", level: "Expert", icon: "Users", highlight: true },
      { name: "Time Management", level: "Expert", icon: "Clock" },
      { name: "Communication", level: "Expert", icon: "MessageSquare" },
      { name: "Adaptability", level: "Expert", icon: "Compass" },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "srv-1",
    title: "Front-End Web & Mobile Support",
    tagline: "Clean, responsive websites and React/React Native interfaces.",
    description: "Building responsive web pages and digital forms with React, Next.js, and modern CSS that look great on any device.",
    icon: "LayoutDashboard",
    deliverables: [
      "Responsive web page layout & styling",
      "React & React Native component assistance",
      "Mobile-friendly interface optimization",
    ],
    technologies: ["React", "React Native", "Next.js", "Tailwind CSS"],
  },
  {
    id: "srv-2",
    title: "IT Support & Hardware Diagnostics",
    tagline: "Computer repair, troubleshooting, and office hardware setup.",
    description: "Fast diagnostics for system slowdowns, hardware repair, software bugs, and workplace printer/network setup.",
    icon: "Cpu",
    deliverables: [
      "Hardware repair, cleaning & parts replacement",
      "Windows OS troubleshooting & speedup",
      "Printer, monitor & workstation setup",
    ],
    technologies: ["Windows OS", "Hardware Repair", "PC Diagnostics"],
  },
  {
    id: "srv-3",
    title: "Data Entry & Inventory Records",
    tagline: "Accurate transaction logging and Excel spreadsheet management.",
    description: "Fast, accurate data encoding, stock level tracking, discrepancy verification, and digital record archiving.",
    icon: "Database",
    deliverables: [
      "High-accuracy data entry & record keeping",
      "Excel transaction & inventory sheets",
      "Stock reconciliation & audit reports",
    ],
    technologies: ["Microsoft Excel", "Word", "Inventory Records"],
  },
  {
    id: "srv-4",
    title: "System Testing & Documentation",
    tagline: "Evaluating web systems, reporting bugs, and authoring manuals.",
    description: "Testing web-based features, logging defects, verifying user requirements, and writing technical reports.",
    icon: "CheckSquare",
    deliverables: [
      "Web application functionality testing",
      "Bug reporting & defect tracking",
      "Technical manuals & project reports",
    ],
    technologies: ["System Testing", "Technical Writing", "QA Checks"],
  },
];
