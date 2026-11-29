"use client";

import React, { useState } from "react";
import { SKILL_CATEGORIES } from "@/lib/mock-data";
import {
  Code2,
  Atom,
  Globe,
  Palette,
  Layers,
  Eye,
  Server,
  Database,
  Cpu,
  Zap,
  Activity,
  Terminal,
  Settings,
  ShieldCheck,
  FileText,
  Workflow,
  Folder,
  Users,
  CheckSquare,
  FileCheck,
  MessageSquare,
  Clock,
  Compass,
  Box,
} from "lucide-react";

const ICON_MAP: Record<string, React.ReactNode> = {
  Atom: <Atom className="w-4 h-4" />,
  Globe: <Globe className="w-4 h-4" />,
  Code2: <Code2 className="w-4 h-4" />,
  Palette: <Palette className="w-4 h-4" />,
  Layers: <Layers className="w-4 h-4" />,
  Eye: <Eye className="w-4 h-4" />,
  Server: <Server className="w-4 h-4" />,
  Database: <Database className="w-4 h-4" />,
  Cpu: <Cpu className="w-4 h-4" />,
  Zap: <Zap className="w-4 h-4" />,
  Activity: <Activity className="w-4 h-4" />,
  Terminal: <Terminal className="w-4 h-4" />,
  Settings: <Settings className="w-4 h-4" />,
  ShieldCheck: <ShieldCheck className="w-4 h-4" />,
  FileText: <FileText className="w-4 h-4" />,
  Workflow: <Workflow className="w-4 h-4" />,
  Folder: <Folder className="w-4 h-4" />,
  Users: <Users className="w-4 h-4" />,
  CheckSquare: <CheckSquare className="w-4 h-4" />,
  FileCheck: <FileCheck className="w-4 h-4" />,
  MessageSquare: <MessageSquare className="w-4 h-4" />,
  Clock: <Clock className="w-4 h-4" />,
  Compass: <Compass className="w-4 h-4" />,
  Box: <Box className="w-4 h-4" />,
};

export function TechStack() {
  const [activeTab, setActiveTab] = useState<number>(0);

  return (
    <section id="skills" className="py-20 md:py-24 bg-[#121212]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        {/* Section 04 Header with Ghost Watermark */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="relative">
            <span className="text-xs font-bold text-[#f05a1a] block mb-1.5">
              04.
            </span>
            <span
              className="pointer-events-none select-none absolute -top-2 left-0 text-6xl sm:text-7xl font-extrabold text-white/[0.03] tracking-tight whitespace-nowrap"
              aria-hidden="true"
            >
              Skills
            </span>
            <h2 className="relative text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Skills
            </h2>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {SKILL_CATEGORIES.map((category, idx) => (
              <button
                key={category.title}
                onClick={() => setActiveTab(idx)}
                className={`px-4 py-2 rounded-[3px] text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeTab === idx
                    ? "bg-[#f05a1a] text-white"
                    : "bg-[#1a1a1a] text-[#9a9a9a] hover:text-white hover:bg-[#242424]"
                }`}
              >
                {category.title}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Panel */}
        <div className="bg-[#1a1a1a] rounded-[4px] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/[0.06]">
            <div>
              <h3 className="text-lg font-bold text-white">
                {SKILL_CATEGORIES[activeTab].title}
              </h3>
              <p className="text-xs text-[#9a9a9a] mt-0.5">
                {SKILL_CATEGORIES[activeTab].description}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {SKILL_CATEGORIES[activeTab].skills.map((skill) => (
              <div
                key={skill.name}
                className="p-4 rounded-[3px] bg-[#141414] hover:bg-[#202020] transition-colors flex items-center gap-3.5 group"
              >
                <div className="w-9 h-9 rounded-[3px] bg-[#1f1f1f] group-hover:bg-[#f05a1a] text-[#f05a1a] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                  {ICON_MAP[skill.icon] || <Code2 className="w-4 h-4" />}
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs sm:text-sm font-bold text-white truncate">
                    {skill.name}
                  </h4>
                  <span className="text-[11px] text-[#8a8a8a]">
                    {skill.level}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
