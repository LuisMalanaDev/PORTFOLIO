"use client";

import React, { useState } from "react";
import { SERVICES } from "@/lib/mock-data";
import {
  LayoutDashboard,
  Cpu,
  Database,
  CheckSquare,
  ShieldCheck,
  Briefcase,
  Layers,
  Award,
} from "lucide-react";

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  LayoutDashboard: <LayoutDashboard className="w-6 h-6" />,
  Cpu: <Cpu className="w-6 h-6" />,
  Database: <Database className="w-6 h-6" />,
  CheckSquare: <CheckSquare className="w-6 h-6" />,
};

const STATS = [
  { icon: ShieldCheck, value: "100%", label: "Data Integrity" },
  { icon: Briefcase, value: "95%+", label: "Ticket Resolution" },
  { icon: Layers, value: "1,000+", label: "Monthly Records" },
  { icon: Award, value: "12+", label: "RealtyFlow Views" },
];

export function Services() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section id="services" className="py-20 md:py-24 bg-[#121212]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
        {/* Section 01 Header with Ghost Watermark */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="relative">
            <span className="text-xs font-bold text-[#f05a1a] block mb-1.5">
              01.
            </span>
            <span
              className="pointer-events-none select-none absolute -top-2 left-0 text-6xl sm:text-7xl font-extrabold text-white/[0.03] tracking-tight whitespace-nowrap"
              aria-hidden="true"
            >
              Services
            </span>
            <h2 className="relative text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Services
            </h2>
          </div>

          <a
            href="#contact"
            className="self-start sm:self-auto px-5 py-2.5 rounded-[3px] bg-[#202020] hover:bg-[#2a2a2a] text-neutral-200 hover:text-white text-[11px] font-bold uppercase tracking-wider transition-colors"
          >
            Inquire Now
          </a>
        </div>

        {/* Service Cards Grid (Active/Hovered card lights up in solid #f05a1a) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((service, idx) => {
            const isActive = activeIndex === idx;
            return (
              <div
                key={service.id}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`p-7 sm:p-8 rounded-[4px] transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[260px] ${
                  isActive
                    ? "bg-[#f05a1a] text-white shadow-[0_18px_40px_rgba(240,90,26,0.22)] -translate-y-1"
                    : "bg-[#1a1a1a] text-white hover:bg-[#202020]"
                }`}
              >
                <div className="space-y-5">
                  <div
                    className={`transition-colors ${
                      isActive ? "text-white" : "text-white"
                    }`}
                  >
                    {SERVICE_ICONS[service.icon]}
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="text-base font-bold leading-snug text-white">
                      {service.title}
                    </h3>
                    <p
                      className={`text-xs leading-relaxed ${
                        isActive ? "text-white/90" : "text-[#9a9a9a]"
                      }`}
                    >
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-white/10 flex flex-wrap gap-1.5">
                  {service.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className={`text-[10px] font-medium px-2 py-0.5 rounded-[2px] ${
                        isActive
                          ? "bg-black/20 text-white"
                          : "bg-[#242424] text-[#a0a0a0]"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Unified 4-Column Horizontal Stats Bar (Reference Signature) */}
        <div className="bg-[#1a1a1a] rounded-[4px] py-10 px-6 sm:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="flex flex-col items-center text-center space-y-2"
                >
                  <Icon className="w-5 h-5 text-[#f05a1a] mb-1" />
                  <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-xs text-[#8a8a8a] font-medium">
                    {stat.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
