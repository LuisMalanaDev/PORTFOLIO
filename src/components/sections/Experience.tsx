"use client";

import React from "react";
import { WORK_EXPERIENCES } from "@/lib/mock-data";
import {
  Calendar,
  MapPin,
} from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <p className="text-xs font-mono uppercase tracking-widest text-neutral-400">
            Professional Experience & Education
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Career Timeline & Background
          </h2>
          <p className="text-sm text-neutral-400">
            Proven track record in municipal government, law enforcement IT support, freelance data management, and systems testing.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="space-y-4">
          {WORK_EXPERIENCES.map((exp, idx) => (
            <div
              key={idx}
              className={`p-6 sm:p-7 rounded-xl transition-all duration-200 ${
                exp.current
                  ? "bg-[#111111]"
                  : "bg-[#0d0d0d] hover:bg-[#121212]"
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
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-neutral-900 text-neutral-400">
                    {exp.type}
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed mb-3">
                {exp.description}
              </p>

              {/* Bullets */}
              <div className="space-y-1.5 pt-2">
                {exp.bullets.map((bullet, bIdx) => (
                  <div
                    key={bIdx}
                    className="flex items-start gap-2 text-xs sm:text-sm text-neutral-400"
                  >
                    <span className="text-neutral-600 shrink-0 select-none font-mono">
                      —
                    </span>
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
