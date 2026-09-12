import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Luis Liam T. Malana | Front-End Developer & IT Support Specialist",
  description:
    "Portfolio of Luis Liam T. Malana, Information Technology professional currently working at the City Government of Lucena. Specializing in Front-End Web Development (Next.js 16, React 19, TypeScript), IT Support, and Data Encoding.",
  keywords: [
    "Luis Liam T. Malana",
    "Liam Malana",
    "Lucena City",
    "Quezon Province",
    "Front-End Developer",
    "IT Support Specialist",
    "Data Encoder",
    "Dalubhasaan ng Lungsod ng Lucena",
    "QPPO",
    "Next.js 16",
    "React 19",
    "TypeScript",
    "PostgreSQL",
    "Prisma ORM",
  ],
  authors: [{ name: "Luis Liam T. Malana" }],
  openGraph: {
    title: "Luis Liam T. Malana | Front-End Developer & IT Support Specialist",
    description:
      "IT professional currently serving at the City Government of Lucena. Front-End Web Development, Hardware Diagnostics, and Municipal Data Encoding.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#080c14",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#080c14] text-slate-100 antialiased selection:bg-cyan-500/20 selection:text-cyan-300">
        <div className="fixed inset-0 bg-grid-pattern pointer-events-none opacity-40 z-0" />
        <div className="relative z-10 flex min-h-screen flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
