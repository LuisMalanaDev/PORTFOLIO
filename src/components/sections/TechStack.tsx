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
    <section id="skills" className="py-20 border-b border-neutral-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <p className="text-xs font-mono uppercase tracking-widest text-neutral-400">
            Areas of Expertise
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white">
            Skills & Technical Proficiency
          </h2>
          <p className="text-sm text-neutral-400">
            Key capabilities across web engineering, IT technical support, and office data operations.
          </p>
        </div>

        {/* Category Selector Tabs with crisp outlines */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {SKILL_CATEGORIES.map((category, idx) => (
            <button
              key={category.title}
              onClick={() => setActiveTab(idx)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-150 cursor-pointer ${
                activeTab === idx
                  ? "bg-white text-black font-semibold border border-white"
                  : "bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700"
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Skills Grid for Active Category with crisp outline */}
        <div className="p-6 sm:p-8 rounded-xl bg-neutral-950 border border-neutral-800">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-white">
              {SKILL_CATEGORIES[activeTab].title}
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1">
              {SKILL_CATEGORIES[activeTab].description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {SKILL_CATEGORIES[activeTab].skills.map((skill) => (
              <div
                key={skill.name}
                className="p-3.5 rounded-lg bg-[#0c0c0c] border border-neutral-850 hover:border-neutral-700 transition-colors flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-md bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300">
                    {ICON_MAP[skill.icon] || <Code2 className="w-4 h-4" />}
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-semibold text-white">
                      {skill.name}
                    </h4>
                    <span className="text-[11px] text-neutral-400">
                      {skill.level}
                    </span>
                  </div>
                </div>

                {skill.highlight && (
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
