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
  type: "Current Role / Government" | "Internship" | "Freelance" | "Technical Experience" | "Education";
  description: string;
  bullets: string[];
}

export const RESUME_INFO = {
  fullName: "Luis Liam T. Malana",
  shortName: "Liam Malana",
  title: "Information Technology Professional",
  currentRole: "IT Support Specialist, Data Encoder & Front-End Developer",
  currentWorkplace: "City Government of Lucena",
  headline: "Information Technology Professional • City of Lucena",
  tagline: "Information Technology graduate from Dalubhasaan ng Lungsod ng Lucena with hands-on expertise in front-end development, IT technical support, municipal data encoding, and real-time enterprise systems.",
  summary: "Information Technology graduate with knowledge of front-end development and proficiency in Microsoft Office applications, including Excel and Word. Experienced in providing IT support through an internship at QPPO, with strong problem-solving abilities and a commitment to continuous learning and professional growth.",
  status: "Currently Active: IT Support / Encoder / Front-End Developer — City of Lucena",
  location: "Lucena City, Quezon, Philippines",
  phone: "+ (63) 977705053",
  phoneRaw: "09777705053",
  email: "liammalana12@gmail.com",
  education: {
    degree: "BS in Information Technology",
    school: "Dalubhasaan ng Lungsod ng Lucena",
    period: "2022 – 2026",
    location: "Lucena City, Quezon Province",
  },
  socialLinks: {
    github: "https://github.com/LuisMalanaDev",
    linkedin: "https://linkedin.com",
    email: "liammalana12@gmail.com",
    phone: "tel:+63977705053",
  },
};

export const WORK_EXPERIENCES: ExperienceItem[] = [
  {
    role: "IT Support Specialist, Data Encoder & Front-End Developer",
    company: "City Government of Lucena (LGU Lucena)",
    location: "Lucena City, Quezon",
    period: "Present",
    current: true,
    type: "Current Role / Government",
    description: "Active technical role combining modern front-end web design, high-volume municipal record encoding, and frontline computer technical assistance.",
    bullets: [
      "Designing and formatting responsive web layouts and digital user interfaces for municipal initiatives.",
      "Managing structured data entry, record encoding, and document archiving with meticulous accuracy.",
      "Providing prompt hardware and software troubleshooting, diagnostics, and repairs to ensure office continuity.",
      "Configuring user accounts, network connectivity, and workstation peripherals across city departments.",
    ],
  },
  {
    role: "IT Support Intern",
    company: "Quezon Provincial Police Office (QPPO)",
    location: "Lucena City, Quezon",
    period: "Feb 2026 - May 2026",
    type: "Internship",
    description: "Supported law enforcement technical infrastructure, maintained digital records, and helped deploy real-time monitoring technology.",
    bullets: [
      "Maintained and updated records through accurate data entry using Microsoft Excel and Microsoft Word, ensuring proper documentation and reporting of technical activities.",
      "Performed hardware and software troubleshooting, maintenance, and basic repair to ensure smooth daily operations.",
      "Participated in the development and implementation of a Live Mobile Patrol Monitoring System to enhance real-time monitoring and operational efficiency.",
    ],
  },
  {
    role: "System Tester / Analyst",
    company: "System Quality & Evaluation Services",
    location: "Lucena City, Quezon",
    period: "Jan 2025 - Dec 2025",
    type: "Technical Experience",
    description: "Evaluated web-based software architectures, audited functionality, and ensured pre-deployment compliance.",
    bullets: [
      "Participated in testing and evaluating a web-based system to ensure all features functioned correctly.",
      "Documented test results and reported system issues for correction and improvement.",
      "Assisted in validating user requirements and ensuring system readiness before presentation and deployment.",
    ],
  },
  {
    role: "Data Entry & Inventory Records Assistant",
    company: "Freelance Client Support",
    location: "Lucena City, Quezon",
    period: "March 2024 - Jan 2025",
    type: "Freelance",
    description: "Delivered accurate inventory tracking, sales transaction recording, and organized documentation for business operations.",
    bullets: [
      "Recorded daily sales and inventory transactions using Microsoft Excel.",
      "Updated stock records and monitored inventory levels to ensure accurate reporting.",
      "Organized business documents and generated simple reports using Microsoft Word and Excel.",
      "Verified transaction data and corrected discrepancies in inventory and sales records.",
      "Assisted with maintaining accurate digital and physical records for business operations.",
    ],
  },
  {
    role: "Basic Web Development Experience",
    company: "Front-End Practice & Interface Design",
    location: "Lucena City, Quezon",
    period: "July 2023 - Nov 2025",
    type: "Technical Experience",
    description: "Hands-on design and implementation of clean, accessible web layouts adhering to modern standards.",
    bullets: [
      "Knowledge of HTML and CSS for creating and styling web pages.",
      "Assisted in designing and formatting website layouts and user interfaces.",
      "Familiar with responsive web design principles and mobile adaptability.",
    ],
  },
  {
    role: "BS in Information Technology",
    company: "Dalubhasaan ng Lungsod ng Lucena",
    location: "Lucena City, Quezon",
    period: "2022 – 2026",
    type: "Education",
    description: "Four-year degree in Information Technology with specialized coursework in web engineering, systems analysis, and enterprise software.",
    bullets: [
      "Led the analysis of system requirements and user needs for the Capstone Project (RealtyFlow).",
      "Assisted with front-end and back-end development, system testing, and debugging.",
      "Contributed to the preparation of thesis documentation and formal technical project reports.",
    ],
  },
];

export const REAL_PROJECTS: ProjectItem[] = [
  {
    id: "proj-1",
    title: "RealtyFlow — Real Estate Brokerage Platform",
    slug: "realtyflow-ramaland",
    client: "Real Estate Company - Ramaland",
    tagline: "Web & Mobile Application Platform with Agent Monitoring, Project Management & Asset Tracking",
    description: "Flagship Capstone Project engineered for Real Estate Company - Ramaland. Led system requirements analysis, user workflow mapping, and assisted with front-end/back-end development, system testing, debugging, and comprehensive thesis documentation.",
    category: "Web & Mobile App",
    tags: ["React", "React Native", "Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200&auto=format&fit=crop",
    metrics: "Capstone Project • Built for Ramaland",
    highlights: [
      "Led analysis of system requirements and real estate agent operational needs",
      "Assisted with basic front-end and back-end development, debugging, and integration",
      "Co-authored complete thesis documentation, project chapters, and presentation defense",
      "Integrated agent performance monitoring, project management boards, and asset tracking",
    ],
  },
  {
    id: "proj-2",
    title: "Live Mobile Patrol Monitoring System",
    slug: "live-mobile-patrol-monitoring",
    client: "Quezon Provincial Police Office (QPPO)",
    tagline: "Real-time mobile patrol tracking & dispatch deployment system",
    description: "Participated in the development and operational implementation of a Live Mobile Patrol Monitoring System for the Quezon Provincial Police Office. Enhanced real-time monitoring, unit dispatch visibility, and technical reporting.",
    category: "IT Systems",
    tags: ["Real-Time Tracking", "Front-End UI", "IT Support", "Hardware Maintenance", "QPPO"],
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=1200&auto=format&fit=crop",
    metrics: "Province-wide Patrol Monitoring • QPPO",
    highlights: [
      "Assisted in testing, UI coordination, and workstation rollout for police dispatchers",
      "Maintained operational data entry and technical reporting using Microsoft Excel and Word",
      "Performed hardware and software troubleshooting to guarantee 24/7 dispatch readiness",
    ],
  },
  {
    id: "proj-3",
    title: "City of Lucena Municipal Information & Encoding Portal",
    slug: "lucena-city-encoding-portal",
    client: "City Government of Lucena",
    tagline: "Digital records, automated forms, and data encoding management portal",
    description: "Production web application designed for the City Government of Lucena. Features high-speed keyboard-navigable data intake forms, spreadsheet exports, and secure database storage.",
    category: "Public Sector",
    tags: ["Next.js 16", "React 19", "Tailwind CSS", "PostgreSQL", "Prisma ORM", "Data Entry"],
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
    metrics: "Zero-Error Municipal Data Encoding",
    highlights: [
      "Engineered for high-volume municipal record encoding and rapid data entry",
      "Structured validation to prevent data entry discrepancies",
      "Seamless integration with Microsoft Excel datasets and administrative filing systems",
    ],
  },
  {
    id: "proj-4",
    title: "Freelance Inventory & Sales Records Ledger",
    slug: "sales-inventory-records",
    client: "Retail Operations",
    tagline: "Daily transaction recording, inventory level audits, and discrepancy resolution",
    description: "Comprehensive inventory management and daily sales transaction ledger utilizing Microsoft Excel formulas, structured records, and audit reconciliation protocols.",
    category: "Data & Inventory",
    tags: ["Microsoft Excel", "Inventory Reconciliation", "Data Entry", "Documentation"],
    featured: false,
    imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop",
    metrics: "Verified Transaction Records",
    highlights: [
      "Recorded daily sales and inventory transactions with accurate reconciliation",
      "Monitored stock levels to prevent supply shortages and inventory variance",
      "Generated simple, clear business reports using Microsoft Word and Excel",
    ],
  },
  {
    id: "proj-5",
    title: "Personal Developer & IT Support Portfolio",
    slug: "developer-portfolio",
    client: "Personal Project",
    tagline: "Monochrome portfolio built with Next.js 16, React 19, Prisma, and PostgreSQL",
    description: "Full-stack personal portfolio showcasing Luis Liam Malana's skills, professional experience, and contact form with React 19 Server Actions and PostgreSQL persistence.",
    category: "Web & Mobile App",
    tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma"],
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1200&auto=format&fit=crop",
    metrics: "Next.js 16 • React 19 • PostgreSQL",
    highlights: [
      "Monochrome black and white minimalist design system",
      "React 19 useActionState and server action database persistence",
      "Responsive across mobile, tablet, and desktop viewports",
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Web & Application Support",
    description: "Building, styling, and maintaining responsive web and mobile interfaces with modern component frameworks.",
    skills: [
      { name: "React", level: "Proficient", icon: "Atom", highlight: true },
      { name: "React Native", level: "Proficient", icon: "Layers", highlight: true },
      { name: "HTML & CSS", level: "Expert", icon: "Code2", highlight: true },
      { name: "Next.js 16 (App Router)", level: "Proficient", icon: "Globe", highlight: true },
      { name: "TypeScript / JavaScript", level: "Proficient", icon: "Terminal", highlight: true },
      { name: "Tailwind CSS", level: "Proficient", icon: "Palette" },
      { name: "Responsive Web Design", level: "Expert", icon: "Eye", highlight: true },
      { name: "Basic Web Layouts", level: "Expert", icon: "Box" },
    ],
  },
  {
    title: "Technical Support",
    description: "Computer hardware troubleshooting, software maintenance, stock organization, and inventory reconciliation.",
    skills: [
      { name: "Software Troubleshooting", level: "Expert", icon: "Activity", highlight: true },
      { name: "Hardware Repair & Maintenance", level: "Expert", icon: "Cpu", highlight: true },
      { name: "Inventory Management", level: "Expert", icon: "Box", highlight: true },
      { name: "Record Keeping & Documentation", level: "Expert", icon: "ShieldCheck", highlight: true },
      { name: "Stock Organization & Storage", level: "Expert", icon: "Layers" },
      { name: "Inventory Counting & Reconciliation", level: "Expert", icon: "Settings", highlight: true },
      { name: "System Diagnostics & Speedup", level: "Expert", icon: "Zap" },
      { name: "Workstation / Printer Setup", level: "Expert", icon: "Server" },
    ],
  },
  {
    title: "IT Operations",
    description: "Office suite proficiency, technical reporting, file management, and user account provisioning.",
    skills: [
      { name: "Microsoft Office Suite", level: "Expert", icon: "Layers", highlight: true },
      { name: "Microsoft Excel (Data & Formulas)", level: "Expert", icon: "Code2", highlight: true },
      { name: "Microsoft Word (Documentation)", level: "Expert", icon: "FileText", highlight: true },
      { name: "Documentation & Reporting", level: "Expert", icon: "Workflow", highlight: true },
      { name: "File Management & Archiving", level: "Expert", icon: "Folder", highlight: true },
      { name: "Data Entry & Records Management", level: "Expert", icon: "Database", highlight: true },
      { name: "User Account Management", level: "Advanced", icon: "Users" },
      { name: "Microsoft PowerPoint", level: "Advanced", icon: "Sparkles" },
    ],
  },
  {
    title: "Professional Skills & Systems Testing",
    description: "Collaborative teamwork, system analysis, quality evaluation, and client communication.",
    skills: [
      { name: "System Testing & Evaluation", level: "Advanced", icon: "CheckSquare", highlight: true },
      { name: "User Requirements Validation", level: "Advanced", icon: "FileCheck", highlight: true },
      { name: "Communication Skills", level: "Expert", icon: "MessageSquare", highlight: true },
      { name: "Team Collaboration", level: "Expert", icon: "Users", highlight: true },
      { name: "Time Management", level: "Expert", icon: "Clock" },
      { name: "Adaptability", level: "Expert", icon: "Compass" },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "srv-1",
    title: "Front-End Web & Mobile Support",
    tagline: "Responsive web design, layout implementation, and React/React Native support.",
    description: "Designing, styling, and implementing clean user interfaces with HTML/CSS, React, React Native, and Next.js 16. Ensuring 100% responsiveness and smooth user experiences across devices.",
    icon: "LayoutDashboard",
    deliverables: [
      "Responsive web page layout and interface styling",
      "React & React Native component assistance",
      "Mobile-friendly layouts with modern CSS & Tailwind",
      "Clean code structure and browser compatibility",
    ],
    technologies: ["React", "React Native", "Next.js 16", "HTML/CSS", "Tailwind CSS"],
  },
  {
    id: "srv-2",
    title: "IT Support & Hardware/Software Diagnostics",
    tagline: "Diagnosing computer slowdowns, software errors, and hardware repairs.",
    description: "Hands-on troubleshooting for office workstations, police IT infrastructure (QPPO), and municipal offices (City of Lucena). Fast diagnostic and hardware repair turnaround.",
    icon: "Cpu",
    deliverables: [
      "Hardware repair, cleaning, and component replacements",
      "Software troubleshooting, installation, and optimization",
      "Workstation and printer peripheral setup",
      "System diagnostics and speedup of slow computers",
    ],
    technologies: ["Windows OS", "Hardware Troubleshooting", "PC Repair", "Peripherals"],
  },
  {
    id: "srv-3",
    title: "Data Entry & Inventory Records Management",
    tagline: "Accurate transaction recording, Excel sheets, and stock reconciliation.",
    description: "Proven record keeping and data entry expertise using Microsoft Excel and Word. Meticulous verification of numbers, stock counts, inventory audits, and digital file organization.",
    icon: "Database",
    deliverables: [
      "Accurate data entry and records management",
      "Daily sales & inventory tracking spreadsheets",
      "Inventory counting and reconciliation reports",
      "Structured digital archiving and file management",
    ],
    technologies: ["Microsoft Excel", "Microsoft Word", "Inventory Control", "Data Archiving"],
  },
  {
    id: "srv-4",
    title: "System Testing & Technical Documentation",
    tagline: "Evaluating web-based systems, documenting bugs, and authoring reports.",
    description: "Experience testing web applications, verifying requirements, logging defects, and preparing multi-chapter thesis and project documentation.",
    icon: "CheckSquare",
    deliverables: [
      "Web system testing and issue documentation",
      "User requirements validation and readiness checks",
      "Technical report and thesis documentation writing",
      "Presentations and user training materials",
    ],
    technologies: ["System Testing", "Technical Writing", "Bug Reporting", "Office Suite"],
  },
];
