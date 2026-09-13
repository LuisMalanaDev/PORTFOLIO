"use client";

import React from "react";
import { WORK_EXPERIENCES } from "@/lib/mock-data";
import {
  Calendar,
  MapPin,
  Download,
} from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="py-20 border-b border-neutral-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <p className="text-xs font-mono uppercase tracking-widest text-neutral-400">
            Professional Experience & Education
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white">
            Career Timeline & Background
          </h2>
          <p className="text-sm text-neutral-400">
            Proven track record in municipal government, police dispatch technology, and freelance data operations.
          </p>
        </div>

        {/* Timeline Grid with crisp outlines */}
        <div className="space-y-4">
          {WORK_EXPERIENCES.map((exp, idx) => (
            <div
              key={idx}
              className={`p-6 sm:p-7 rounded-xl border transition-all duration-150 ${
                exp.current
                  ? "bg-neutral-950 border-neutral-600 shadow-sm"
                  : "bg-neutral-950/80 border-neutral-800 hover:border-neutral-700"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      {exp.role}
                    </h3>
                    {exp.current && (
                      <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-white text-black">
                        Current Role
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-400">
                    <span className="font-medium text-neutral-200">
                      {exp.company}
                    </span>
                    <span className="text-neutral-600">•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-neutral-500" />
                      {exp.location}
                    </span>
                    <span className="text-neutral-600">•</span>
                    <span className="flex items-center gap-1 font-mono text-neutral-300">
                      <Calendar className="w-3 h-3 text-neutral-500" />
                      {exp.period}
                    </span>
                  </div>
                </div>

                <div className="shrink-0">
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-neutral-900 border border-neutral-800 text-neutral-400">
                    {exp.type}
                  </span>
                </div>
              </div>

              {/* Core Bullets - Concise & High-Impact */}
              <div className="space-y-1.5 pt-2 border-t border-neutral-900">
                {exp.bullets.map((bullet, bIdx) => (
                  <div
                    key={bIdx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-300"
                  >
                    <span className="text-neutral-500 font-mono select-none">—</span>
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Download Resume Banner at bottom of Experience */}
        <div className="mt-8 p-5 rounded-xl bg-neutral-950 border border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h4 className="text-sm font-semibold text-white">Need a copy for your hiring team?</h4>
            <p className="text-xs text-neutral-400">Download the complete one-page resume in PDF format.</p>
          </div>
          <a
            href="/Luis_Liam_Malana_Resume.pdf"
            download="Luis_Liam_Malana_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg bg-white text-black hover:bg-neutral-200 text-xs font-semibold flex items-center gap-2 transition-all active:scale-95 shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Resume (PDF)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
