import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding real portfolio projects for Luis Liam T. Malana into PostgreSQL...");

  const projects = [
    {
      title: "RealtyFlow — Real Estate Brokerage Platform",
      slug: "realtyflow-ramaland",
      tagline: "Web & Mobile Application Platform with Agent Monitoring, Project Management & Asset Tracking",
      description: "Flagship Capstone Project engineered for Real Estate Company - Ramaland. Led system requirements analysis, user workflow mapping, and assisted with front-end/back-end development, system testing, debugging, and comprehensive thesis documentation.",
      category: "Web & Mobile App",
      tags: ["React", "React Native", "Next.js", "TypeScript", "PostgreSQL", "Prisma"],
      featured: true,
      imageUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200&auto=format&fit=crop",
      metrics: "Capstone Project • Ramaland",
      sortOrder: 1,
    },
    {
      title: "Live Mobile Patrol Monitoring System",
      slug: "live-mobile-patrol-monitoring",
      tagline: "Real-time mobile patrol tracking & dispatch deployment system",
      description: "Participated in the development and operational implementation of a Live Mobile Patrol Monitoring System for the Quezon Provincial Police Office (QPPO). Enhanced real-time monitoring, unit dispatch visibility, and technical reporting.",
      category: "IT Systems",
      tags: ["Real-Time Tracking", "Front-End UI", "IT Support", "Hardware Maintenance", "QPPO"],
      featured: true,
      imageUrl: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=1200&auto=format&fit=crop",
      metrics: "Patrol Monitoring • QPPO",
      sortOrder: 2,
    },
    {
      title: "City of Lucena Municipal Information & Encoding Portal",
      slug: "lucena-city-encoding-portal",
      tagline: "Digital records, automated forms, and data encoding management portal",
      description: "Production web application designed for the City Government of Lucena. Features high-speed keyboard-navigable data intake forms, spreadsheet exports, and secure database storage.",
      category: "Public Sector",
      tags: ["Next.js 16", "React 19", "Tailwind CSS", "PostgreSQL", "Prisma ORM", "Data Entry"],
      featured: true,
      imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
      metrics: "Zero-Error Municipal Data Encoding",
      sortOrder: 3,
    },
    {
      title: "Freelance Inventory & Sales Records Ledger",
      slug: "sales-inventory-records",
      tagline: "Daily transaction recording, inventory level audits, and discrepancy resolution",
      description: "Comprehensive inventory management and daily sales transaction ledger utilizing Microsoft Excel formulas, structured records, and audit reconciliation protocols.",
      category: "Data & Inventory",
      tags: ["Microsoft Excel", "Inventory Reconciliation", "Data Entry", "Documentation"],
      featured: false,
      imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop",
      metrics: "Verified Transaction Records",
      sortOrder: 4,
    },
    {
      title: "Personal Developer & IT Support Portfolio",
      slug: "developer-portfolio",
      tagline: "Monochrome portfolio built with Next.js 16, React 19, Prisma, and PostgreSQL",
      description: "Full-stack personal portfolio showcasing Luis Liam Malana's skills, professional experience, and contact form with React 19 Server Actions and PostgreSQL persistence.",
      category: "Web & Mobile App",
      tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma"],
      featured: true,
      imageUrl: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1200&auto=format&fit=crop",
      metrics: "Next.js 16 • React 19 • PostgreSQL",
      sortOrder: 5,
    },
  ];

  for (const project of projects) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: project,
      create: project,
    });
  }

  console.log("Database seeded successfully with updated projects for Luis Liam T. Malana.");
}

main()
  .catch((e) => {
    console.error("Failed to seed database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
