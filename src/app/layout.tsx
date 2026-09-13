import type { Metadata, Viewport } from "next";
import { Inter, Barlow_Condensed } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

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
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${barlowCondensed.variable} font-sans min-h-screen bg-[#050505] text-neutral-100 antialiased selection:bg-white selection:text-black relative overflow-x-hidden`}
      >
        {/* Ambient Modern Background Layer */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10" aria-hidden="true">
          {/* Subtle Masked Grid */}
          <div className="absolute inset-0 bg-grid-pattern opacity-30 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_20%,#000_60%,transparent_100%)]" />

          {/* Top Center Hero Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.07)_0%,rgba(255,255,255,0.02)_40%,transparent_75%)] blur-2xl" />

          {/* Top Right Subtle Indigo Accent Orb */}
          <div className="absolute -top-24 right-[-10%] w-[550px] h-[550px] rounded-full bg-gradient-to-br from-indigo-500/10 via-purple-500/05 to-transparent blur-[140px]" />

          {/* Mid Left Subtle Cyan Accent Orb (Projects & Experience) */}
          <div className="absolute top-[800px] left-[-15%] w-[650px] h-[650px] rounded-full bg-gradient-to-tr from-cyan-500/08 via-blue-600/04 to-transparent blur-[150px]" />

          {/* Mid Right Subtle Ambient Glow */}
          <div className="absolute top-[1700px] right-[-10%] w-[520px] h-[520px] rounded-full bg-gradient-to-bl from-white/05 via-slate-400/03 to-transparent blur-[140px]" />

          {/* Lower Ambient Footer Glow */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] rounded-full bg-gradient-to-t from-white/04 via-neutral-500/02 to-transparent blur-[130px]" />
        </div>

        <div className="relative z-10 flex min-h-screen flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
