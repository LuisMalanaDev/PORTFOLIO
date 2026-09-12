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
  title: "Front-End Developer & IT Support Specialist",
  currentRole: "IT Support Specialist, Data Encoder & Front-End Developer",
  currentWorkplace: "City Government of Lucena",
  tagline: "Bridging modern responsive web applications with reliable IT system infrastructure.",
  summary: "Information Technology professional experienced in front-end development (React, React Native, Next.js), hardware/network diagnostics, and high-accuracy data operations across local government (City of Lucena) and law enforcement systems (QPPO).",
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
      "Engineered responsive front-end interfaces and digital intake forms, accelerating municipal data processing for city staff.",
      "Processed and archived daily municipal records with 100% data integrity and zero record discrepancies.",
      "Resolved 95%+ of workstation hardware, network, and software tickets on first contact, minimizing municipal office downtime.",
    ],
  },
  {
    role: "IT Support Intern",
    company: "Quezon Provincial Police Office (QPPO)",
    location: "Lucena City, Quezon",
    period: "Feb 2026 - May 2026",
    type: "Internship",
    bullets: [
      "Assisted deployment of the Live Mobile Patrol Monitoring System, enhancing real-time dispatch visibility across police units.",
      "Maintained 99%+ workstation availability across headquarters through proactive hardware diagnostics and OS maintenance.",
      "Managed zero-error incident logs and technical reporting spreadsheets using Microsoft Excel and Word.",
    ],
  },
  {
    role: "System Tester / Analyst",
    company: "System Quality & Evaluation Services",
    location: "Lucena City, Quezon",
    period: "Jan 2025 - Dec 2025",
    type: "Technical Work",
    bullets: [
      "Conducted rigorous QA testing on web-based platforms, identifying, documenting, and validating 50+ bug fixes prior to deployment.",
      "Verified user requirements against functional workflows, preventing critical blocker defects from reaching production.",
    ],
  },
  {
    role: "Data Entry & Inventory Records Assistant",
    company: "Freelance Client Support",
    location: "Lucena City, Quezon",
    period: "March 2024 - Jan 2025",
    type: "Freelance",
    bullets: [
      "Reconciled 1,000+ monthly retail transactions and inventory movements with zero variance during quarterly audits.",
      "Automated spreadsheet formula templates, cutting routine inventory reporting time by 35%.",
    ],
  },
  {
    role: "Basic Web Development Experience",
    company: "Front-End Practice & Interface Design",
    location: "Lucena City, Quezon",
    period: "July 2023 - Nov 2025",
    type: "Technical Work",
    bullets: [
      "Designed and styled 10+ responsive web pages and components using HTML5, CSS3, and modern UI practices.",
      "Ensured seamless cross-browser compatibility and optimized mobile responsiveness across phone and desktop viewports.",
    ],
  },
  {
    role: "BS in Information Technology",
    company: "Dalubhasaan ng Lungsod ng Lucena",
    location: "Lucena City, Quezon",
    period: "2022 – 2026",
    type: "Education",
    bullets: [
      "Led user requirement specifications and assisted full-stack development of RealtyFlow capstone project.",
      "Co-authored thesis documentation and technical defense reports, achieving top capstone evaluation marks.",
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
    description: "Capstone project built for Ramaland. Led user requirements analysis and engineered 12+ responsive interfaces for real-time agent tracking and asset management, streamlining broker workflows by 40%.",
    category: "Web & Mobile App",
    tags: ["React", "React Native", "Next.js", "TypeScript", "PostgreSQL"],
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200&auto=format&fit=crop",
    metrics: "12+ Interfaces • Capstone Honors • Ramaland",
    highlights: [
      "Engineered modular React & React Native screens reducing broker data entry time by 40%",
      "Led requirement analysis and system architecture with the Ramaland leadership team",
      "Co-authored thesis documentation resulting in top capstone defense marks",
    ],
  },
  {
    id: "proj-2",
    title: "Live Mobile Patrol Monitoring System",
    slug: "live-mobile-patrol-monitoring",
    client: "Quezon Provincial Police Office (QPPO)",
    tagline: "Real-time patrol tracking & dispatch deployment interface",
    description: "Assisted in the rollout of a live patrol monitoring interface to coordinate police dispatch and real-time patrol visibility across Quezon Province.",
    category: "IT Systems",
    tags: ["Real-Time Tracking", "Front-End UI", "IT Support", "QPPO"],
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=1200&auto=format&fit=crop",
    metrics: "Live Patrol Tracking • 99% Station Uptime",
    highlights: [
      "Coordinated dispatch dashboard setup and workstation deployment at headquarters",
      "Maintained 99%+ uptime across critical dispatch terminals through rapid diagnostic support",
      "Standardized incident logging and patrol shift reporting in structured Excel spreadsheets",
    ],
  },
  {
    id: "proj-3",
    title: "City of Lucena Municipal Portal",
    slug: "lucena-city-encoding-portal",
    client: "City Government of Lucena",
    tagline: "Digital records, automated forms & data encoding system",
    description: "High-speed municipal data encoding system featuring keyboard-first intake forms, automated validation, and instant document archival with 100% data integrity.",
    category: "Public Sector",
    tags: ["Next.js 16", "React 19", "Tailwind CSS", "Data Encoding"],
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
    metrics: "100% Data Integrity • Zero Discrepancies",
    highlights: [
      "Implemented keyboard-navigable intake forms eliminating user entry errors",
      "Processed daily municipal records with 100% data integrity and zero discrepancies",
      "Integrated structured export tools for immediate spreadsheet synchronization",
    ],
  },
  {
    id: "proj-4",
    title: "Inventory & Sales Records Ledger",
    slug: "sales-inventory-records",
    client: "Retail Operations",
    tagline: "Daily transaction recording, stock audits & variance tracking",
    description: "Automated Excel ledger tracking daily sales, inventory levels, and stock reconciliation for retail operations with zero audit variance.",
    category: "Data & Inventory",
    tags: ["Microsoft Excel", "Inventory Audits", "Data Records"],
    featured: false,
    imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop",
    metrics: "1,000+ Records/Mo • Zero Variance",
    highlights: [
      "Reconciled 1,000+ monthly retail sales transactions with zero audit discrepancies",
      "Built automated formula models calculating reorder points and stock depreciation",
      "Reduced weekly reconciliation time by 35% with structured summary reports",
    ],
  },
  {
    id: "proj-5",
    title: "Personal Developer Portfolio",
    slug: "developer-portfolio",
    client: "Personal Project",
    tagline: "Modern minimal portfolio with React 19 and Next.js 16",
    description: "Production portfolio featuring Next.js 16 App Router, Turbopack, live Web3Forms email pipeline, downloadable resume, and minimalist monochrome UI.",
    category: "Web & Mobile App",
    tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS"],
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1200&auto=format&fit=crop",
    metrics: "Next.js 16 • React 19 • Vercel CI/CD",
    highlights: [
      "Engineered with Next.js 16 Turbopack and React 19 for near-instant rendering",
      "Dual email delivery to liammalana12@gmail.com with local JSON backup",
      "Automated CI/CD pipeline deploying directly to Vercel upon GitHub push",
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
