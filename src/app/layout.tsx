import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Luis Liam T. Malana | Front-End Developer & IT Support Specialist",
  description:
    "Portfolio of Luis Liam T. Malana, Information Technology professional currently working at the City Government of Lucena. Specializing in Front-End Web Development (Next.js 16, React 19, TypeScript), IT Support, and Data Encoding.",
  authors: [{ name: "Luis Liam T. Malana" }],
  openGraph: {
    title: "Luis Liam T. Malana | Front-End Developer & IT Support Specialist",
    description:
      "IT professional currently serving at the City Government of Lucena. Front-End Web Development, Hardware Diagnostics, and Municipal Data Encoding.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#121212",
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
        className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} font-sans min-h-screen bg-[#121212] text-white antialiased selection:bg-[#f05a1a] selection:text-white overflow-x-hidden`}
      >
        <div className="relative flex min-h-screen flex-col">{children}</div>
      </body>
    </html>
  );
}
