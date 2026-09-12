"use client";

import React from "react";
import { RESUME_INFO } from "@/lib/mock-data";
import { Badge } from "@/components/ui/Badge";
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

export function Hero() {
  const stats = [
    { label: "Current Workplace", value: "City of Lucena" },
    { label: "Law Enforcement System", value: "QPPO Patrol" },
    { label: "Academic Degree", value: "BSIT (DLL 2022–2026)" },
    { label: "Capstone Platform", value: "RealtyFlow (Ramaland)" },
  ];

  return (
    <section
      id="about"
      className="relative pt-32 pb-16 md:pt-40 md:pb-24"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center space-y-6 max-w-3xl mx-auto">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900 text-neutral-200 text-xs sm:text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span>Currently working at the <strong>City Government of Lucena</strong></span>
          </div>

          {/* Name & Headline */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
              {RESUME_INFO.fullName}
            </h1>
            <p className="text-lg sm:text-xl font-mono text-neutral-400 uppercase tracking-widest text-xs sm:text-sm">
              {RESUME_INFO.title}
            </p>
          </div>

          {/* Value Proposition */}
          <p className="text-sm sm:text-base md:text-lg text-neutral-300 max-w-2xl font-normal leading-relaxed">
            {RESUME_INFO.summary}
          </p>

          {/* Location, Phone, Email Bar */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-neutral-400 py-1">
            <span className="flex items-center gap-1.5 text-neutral-300">
              <MapPin className="w-4 h-4 text-neutral-400 shrink-0" />
              {RESUME_INFO.location}
            </span>
            <span className="text-neutral-700 hidden sm:inline">•</span>
            <a
              href="tel:09777705053"
              className="flex items-center gap-1.5 text-neutral-300 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-neutral-400 shrink-0" />
              {RESUME_INFO.phone}
            </a>
            <span className="text-neutral-700 hidden sm:inline">•</span>
            <a
              href={`mailto:${RESUME_INFO.email}`}
              className="flex items-center gap-1.5 text-neutral-300 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-neutral-400 shrink-0" />
              {RESUME_INFO.email}
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto pt-2">
            <a
              href="#projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm text-black bg-white hover:bg-neutral-200 transition-all active:scale-[0.98] group"
            >
              <span>View Systems & Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>

            <a
              href="#experience"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium text-sm text-neutral-200 bg-neutral-900 hover:bg-neutral-800 transition-all active:scale-[0.98]"
            >
              <span>Experience & Roles</span>
            </a>

            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg font-medium text-sm text-neutral-400 hover:text-white hover:bg-neutral-900 transition-all active:scale-[0.98]"
            >
              <span>Get in Touch</span>
            </a>
          </div>

          {/* Key Skill Badges Banner */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-3 text-xs text-neutral-400">
            <span className="text-neutral-500 font-mono text-[11px] mr-1">Areas:</span>
            <Badge variant="default" size="sm">
              React & React Native
            </Badge>
            <Badge variant="default" size="sm">
              Software Troubleshooting
            </Badge>
            <Badge variant="default" size="sm">
              Microsoft Excel & Data Entry
            </Badge>
            <Badge variant="default" size="sm">
              System Testing & Analysis
            </Badge>
          </div>
        </div>

        {/* Highlight Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14 pt-8">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-5 rounded-xl bg-[#0d0d0d] flex flex-col items-center text-center group hover:bg-[#141414] transition-colors"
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
      </div>
    </section>
  );
}
