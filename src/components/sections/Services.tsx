"use client";

import React from "react";
import { SERVICES } from "@/lib/mock-data";
import {
  LayoutDashboard,
  Cpu,
  Database,
  CheckSquare,
  ArrowRight,
} from "lucide-react";

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  LayoutDashboard: <LayoutDashboard className="w-5 h-5 text-white" />,
  Cpu: <Cpu className="w-5 h-5 text-white" />,
  Database: <Database className="w-5 h-5 text-white" />,
  CheckSquare: <CheckSquare className="w-5 h-5 text-white" />,
};

export function Services() {
  return (
    <section id="services" className="py-20 border-b border-neutral-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <p className="text-xs font-mono uppercase tracking-widest text-neutral-400">
            Professional Offerings
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white">
            Services & Technical Capabilities
          </h2>
          <p className="text-sm text-neutral-400">
            Practical technology solutions for front-end interfaces, computer troubleshooting, and office data operations.
          </p>
        </div>

        {/* Services Grid with crisp 1px borders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="p-6 sm:p-7 rounded-xl border border-neutral-800 bg-neutral-950 flex flex-col justify-between group hover:border-neutral-600 hover:bg-[#0e0e0e] transition-all duration-150"
            >
              <div className="space-y-3.5">
                {/* Header Icon & Title */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center">
                    {SERVICE_ICONS[service.icon]}
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      {service.title}
                    </h3>
                    <p className="text-xs text-neutral-400">
                      {service.tagline}
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  {service.description}
                </p>

                {/* Key Deliverables List - Concise */}
                <div className="space-y-1.5 pt-1">
                  <h4 className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 font-mono">
                    Key Deliverables
                  </h4>
                  <ul className="space-y-1">
                    {service.deliverables.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs text-neutral-300"
                      >
                        <span className="text-neutral-500 font-mono select-none">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Tech Pills & CTA */}
              <div className="pt-4 mt-4 border-t border-neutral-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-neutral-300 transition-colors"
                >
                  <span>Inquire</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
