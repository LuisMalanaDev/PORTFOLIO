"use client";

import React, { useState } from "react";
import { RESUME_INFO } from "@/lib/mock-data";
import { Badge } from "@/components/ui/Badge";
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
  Download,
  Github,
  ShieldCheck,
  Layers,
  Zap,
  CheckCircle2,
  Code2,
  Wrench,
  Database,
} from "lucide-react";

export function Hero() {
  const [selectedRole, setSelectedRole] = useState<string>("all");

  const roleFocuses = [
    {
      id: "all",
      label: "All Capabilities",
      badge: "Full Profile",
      headline: RESUME_INFO.title,
      description: RESUME_INFO.summary,
      skills: ["React & React Native", "Hardware Diagnostics", "Excel Data Modeling", "QPPO & LGU Lucena"],
      targetLink: "#projects",
      targetText: "View Systems & Projects",
    },
    {
      id: "frontend",
      label: "Front-End Developer",
      badge: "Web & Mobile Focus",
      headline: "Front-End & Mobile Application Developer",
      description: "Building responsive, modern user interfaces with React, React Native, Next.js 16, TypeScript, and Tailwind CSS. Experienced in component architecture and full capstone deployment.",
      skills: ["React & Next.js 16", "React Native", "TypeScript", "Tailwind CSS", "Mobile UI"],
      targetLink: "#projects",
      targetText: "View Front-End Projects",
    },
    {
      id: "itsupport",
      label: "IT Support Specialist",
      badge: "Systems & Infrastructure",
      headline: "IT Support & Hardware Diagnostics Specialist",
      description: "Field-tested technical support professional with real-world experience at QPPO Police HQ and the City Government of Lucena. Specializing in hardware repair, OS troubleshooting, and 95%+ ticket resolution.",
      skills: ["Hardware Repair & Maintenance", "99% Station Uptime", "Patrol Dispatch Support", "Workstation Diagnostics"],
      targetLink: "#experience",
      targetText: "View Support History",
    },
    {
      id: "data",
      label: "Data Operations & QA",
      badge: "Accuracy & Verification",
      headline: "Data Operations Specialist & System QA Analyst",
      description: "High-precision municipal data encoder and software tester. Track record of 100% data integrity in government archives, advanced Excel formulas, and zero-variance inventory audits.",
      skills: ["100% Municipal Data Integrity", "Advanced Excel Formulas", "QA Testing & Defect Tracking", "Inventory Audits"],
      targetLink: "#skills",
      targetText: "View Data & QA Skills",
    },
  ];

  const currentFocus = roleFocuses.find((r) => r.id === selectedRole) || roleFocuses[0];

  const stats = [
    { label: "Active Public Service", value: "City of Lucena" },
    { label: "Law Enforcement IT", value: "QPPO Patrol" },
    { label: "Degree & Year", value: "BSIT (2022–2026)" },
    { label: "Capstone Platform", value: "RealtyFlow" },
  ];

  return (
    <section
      id="about"
      className="relative pt-32 pb-16 md:pt-40 md:pb-24 border-b border-neutral-900"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center space-y-6 max-w-3xl mx-auto">
          {/* Status Badge with crisp border */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-200 text-xs sm:text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span>Currently serving at the <strong>City Government of Lucena</strong></span>
          </div>

          {/* Name & Headline */}
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
              {RESUME_INFO.fullName}
            </h1>
            <p className="text-xs sm:text-sm font-mono uppercase tracking-widest text-neutral-400">
              {currentFocus.headline}
            </p>
          </div>

          {/* Targeted Role Switcher - Interactive tabs for recruiters */}
          <div className="w-full max-w-xl">
            <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 mb-2 flex items-center justify-center gap-1.5">
              <span>Recruiter Focus: Select Target Role</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-xl bg-neutral-950 border border-neutral-800">
              {roleFocuses.map((role) => (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    selectedRole === role.id
                      ? "bg-white text-black font-semibold shadow-sm"
                      : "text-neutral-400 hover:text-white hover:bg-neutral-900"
                  }`}
                >
                  {role.label}
                </button>
              ))}
            </div>
          </div>

          {/* Value Proposition - Adapted to current focus */}
          <p className="text-sm sm:text-base md:text-lg text-neutral-300 max-w-2xl font-normal leading-relaxed min-h-[50px] transition-all">
            {currentFocus.description}
          </p>

          {/* Location, Phone, Email, GitHub Bar */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-xs sm:text-sm text-neutral-400 py-1">
            <span className="flex items-center gap-1.5 text-neutral-300">
              <MapPin className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
              {RESUME_INFO.location}
            </span>
            <span className="text-neutral-700 hidden sm:inline">•</span>
            <a
              href="tel:09777705053"
              className="flex items-center gap-1.5 text-neutral-300 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
              {RESUME_INFO.phone}
            </a>
            <span className="text-neutral-700 hidden sm:inline">•</span>
            <a
              href={`mailto:${RESUME_INFO.email}`}
              className="flex items-center gap-1.5 text-neutral-300 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
              {RESUME_INFO.email}
            </a>
            <span className="text-neutral-700 hidden sm:inline">•</span>
            <a
              href={RESUME_INFO.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-neutral-300 hover:text-white transition-colors"
            >
              <Github className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
              <span>GitHub</span>
            </a>
          </div>

          {/* CTA Buttons with crisp border */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto pt-2">
            <a
              href={currentFocus.targetLink}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm text-black bg-white hover:bg-neutral-200 transition-all active:scale-[0.98] group"
            >
              <span>{currentFocus.targetText}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>

            <a
              href="/Luis_Liam_Malana_Resume.pdf"
              download="Luis_Liam_Malana_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg font-medium text-sm text-white bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 hover:border-neutral-500 transition-all active:scale-[0.98]"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume (PDF)</span>
            </a>

            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg font-medium text-sm text-neutral-400 hover:text-white hover:bg-neutral-900 border border-neutral-800 hover:border-neutral-700 transition-all active:scale-[0.98]"
            >
              <span>Get in Touch</span>
            </a>
          </div>

          {/* Key Skill Badges Banner - Dynamic based on target role */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs text-neutral-400">
            <span className="text-neutral-500 font-mono text-[11px] mr-1">
              {currentFocus.badge}:
            </span>
            {currentFocus.skills.map((skill, sIdx) => (
              <Badge key={sIdx} variant="default" size="sm">
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        {/* Highlight Metrics Grid with crisp 1px borders */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-neutral-900">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 hover:border-neutral-600 transition-colors flex flex-col items-center text-center"
            >
              <span className="text-sm sm:text-base font-bold text-white tracking-tight">
                {stat.value}
              </span>
              <span className="text-xs text-neutral-400 mt-1 font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Why Hire Luis Liam? (Elevator Pitch Banner) */}
        <div className="mt-10 pt-8 border-t border-neutral-900">
          <div className="text-center sm:text-left mb-6 flex flex-col sm:flex-row items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                Core Value Proposition
              </p>
              <h3 className="text-xl font-bold text-white tracking-tight">
                Why Hire Luis Liam?
              </h3>
            </div>
            <span className="text-xs text-neutral-400 font-mono border border-neutral-800 px-2.5 py-1 rounded-md bg-neutral-950">
              Reliability • Versatility • Accuracy
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Card 1: Proven Reliability */}
            <div className="p-5 sm:p-6 rounded-xl bg-neutral-950 border border-neutral-800 hover:border-neutral-600 transition-colors space-y-3">
              <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block mb-1">
                  High-Trust Environments
                </span>
                <h4 className="text-base font-bold text-white">
                  Proven Public-Sector Reliability
                </h4>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed">
                Active service at the <strong>City Government of Lucena</strong> and technical internship at <strong>QPPO Police Headquarters</strong> managing sensitive records, patrol dispatch terminals, and critical workstations.
              </p>
            </div>

            {/* Card 2: Dual Front-End & Hardware Competency */}
            <div className="p-5 sm:p-6 rounded-xl bg-neutral-950 border border-neutral-800 hover:border-neutral-600 transition-colors space-y-3">
              <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block mb-1">
                  Hybrid Technical Edge
                </span>
                <h4 className="text-base font-bold text-white">
                  Front-End UI & System Diagnostics
                </h4>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed">
                Seamlessly bridges software and hardware — crafting responsive interfaces in <strong>React, React Native & Next.js</strong> while diagnosing motherboard faults, OS performance bottlenecks, and workplace networks.
              </p>
            </div>

            {/* Card 3: 100% Accuracy & Immediate Execution */}
            <div className="p-5 sm:p-6 rounded-xl bg-neutral-950 border border-neutral-800 hover:border-neutral-600 transition-colors space-y-3">
              <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block mb-1">
                  Work Ethic & Precision
                </span>
                <h4 className="text-base font-bold text-white">
                  Zero-Variance Accuracy & Fast Ramp-Up
                </h4>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed">
                Proven track record of <strong>100% data integrity</strong> across 1,000+ monthly records, 95%+ first-contact ticket resolution, and self-directed problem-solving with minimal onboarding needed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
