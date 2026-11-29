"use client";

import React from "react";
import { WORK_EXPERIENCES } from "@/lib/mock-data";
import { Calendar, MapPin, Download } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="py-20 md:py-24 bg-[#121212]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
        {/* Section 03 Header with Ghost Watermark */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="relative">
            <span className="text-xs font-bold text-[#f05a1a] block mb-1.5">
              03.
            </span>
            <span
              className="pointer-events-none select-none absolute -top-2 left-0 text-6xl sm:text-7xl font-extrabold text-white/[0.03] tracking-tight whitespace-nowrap"
              aria-hidden="true"
            >
              Experience
            </span>
            <h2 className="relative text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Experience
            </h2>
          </div>

          <a
            href="/Luis_Liam_Malana_Resume.pdf"
            download="Luis_Liam_Malana_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-[3px] bg-[#202020] hover:bg-[#f05a1a] text-neutral-200 hover:text-white text-[11px] font-bold uppercase tracking-wider transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Resume</span>
          </a>
        </div>

        {/* Clean 2-Column Matte Charcoal Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {WORK_EXPERIENCES.map((exp, idx) => (
            <div
              key={idx}
              className={`p-6 sm:p-7 rounded-[4px] bg-[#1a1a1a] transition-colors hover:bg-[#1f1f1f] flex flex-col justify-between space-y-4 ${
                exp.current ? "border-l-[3px] border-[#f05a1a]" : "border-l-[3px] border-transparent"
              }`}
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-[2px] ${
                      exp.current
                        ? "bg-[#f05a1a] text-white"
                        : "bg-[#242424] text-[#a0a0a0]"
                    }`}
                  >
                    {exp.current ? "Current Role" : exp.type}
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-xs text-[#9a9a9a]">
                    <Calendar className="w-3.5 h-3.5 text-[#f05a1a]" />
                    {exp.period}
                  </span>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                    {exp.role}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#9a9a9a] mt-1">
                    <span className="text-neutral-200 font-medium">
                      {exp.company}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#777777]" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="space-y-1.5 pt-2 border-t border-white/[0.06]">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#b0b0b0] leading-relaxed"
                    >
                      <span className="text-[#f05a1a] font-bold select-none">
                        •
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
