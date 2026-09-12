"use client";

import React, { useState } from "react";
import Image from "next/image";
import { REAL_PROJECTS, ProjectItem } from "@/lib/mock-data";
import {
  ExternalLink,
  Github,
  ArrowUpRight,
  X,
} from "lucide-react";

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  const categories = [
    "All",
    "Web & Mobile App",
    "IT Systems",
    "Public Sector",
    "Data & Inventory",
  ];

  const filteredProjects =
    selectedCategory === "All"
      ? REAL_PROJECTS
      : REAL_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-mono uppercase tracking-widest text-neutral-400">
              Selected Works & Capstone
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Systems & Project Experience
            </h2>
            <p className="text-sm text-neutral-400">
              Real-world systems spanning capstone engineering for Ramaland, police patrol tracking at QPPO, and municipal government tools.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-1 p-1 bg-[#0d0d0d] rounded-lg">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-150 cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-white text-black font-semibold"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-xl bg-[#0d0d0d] overflow-hidden flex flex-col group transition-all duration-200 hover:bg-[#121212]"
            >
              {/* Image / Preview Mockup */}
              <div className="relative h-44 w-full overflow-hidden bg-neutral-900">
                <Image
                  src={project.imageUrl}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300 opacity-75 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-black/30" />

                {/* Category Pill */}
                <div className="absolute top-3 right-3">
                  <span className="bg-black/90 text-[10px] font-semibold text-neutral-300 uppercase tracking-wider px-2 py-0.5 rounded">
                    {project.category}
                  </span>
                </div>

                {/* Client Pill */}
                {project.client && (
                  <div className="absolute bottom-3 left-3 bg-black/85 text-[11px] font-medium text-neutral-300 px-2.5 py-0.5 rounded">
                    {project.client}
                  </div>
                )}
              </div>

              {/* Project Card Content */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-white group-hover:text-neutral-200 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-neutral-400 font-medium line-clamp-1">
                    {project.tagline}
                  </p>
                  <p className="text-xs text-neutral-400 leading-relaxed line-clamp-3 pt-1">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono bg-[#141414] text-neutral-300 px-2 py-0.5 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions & Links */}
                  <div className="flex items-center justify-between pt-3">
                    <button
                      onClick={() => setActiveModalProject(project)}
                      className="text-xs font-semibold text-white hover:text-neutral-300 flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <span>System Breakdown</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} repository`}
                          className="p-1.5 rounded bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} Live demo`}
                          className="p-1.5 rounded bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-sm animate-fade-in">
          <div className="max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-xl bg-[#0d0d0d] p-6 sm:p-8 space-y-6 relative shadow-2xl">
            <button
              onClick={() => setActiveModalProject(null)}
              className="absolute top-5 right-5 p-2 rounded-lg bg-neutral-900 text-neutral-400 hover:text-white cursor-pointer transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                {activeModalProject.category} {activeModalProject.client ? `• ${activeModalProject.client}` : ""}
              </span>
              <h3 className="text-2xl font-bold text-white">
                {activeModalProject.title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 font-medium">
                {activeModalProject.tagline}
              </p>
            </div>

            <div className="relative h-56 w-full rounded-lg overflow-hidden">
              <Image
                src={activeModalProject.imageUrl}
                alt={activeModalProject.title}
                fill
                className="object-cover grayscale"
              />
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 font-mono">
                System Overview
              </h4>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                {activeModalProject.description}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 font-mono">
                Key Contributions & Highlights
              </h4>
              <ul className="space-y-1.5">
                {activeModalProject.highlights.map((highlight, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs sm:text-sm text-neutral-300"
                  >
                    <span className="text-neutral-500 font-mono select-none">—</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 font-mono">
                Technologies & Tools
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {activeModalProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono px-2 py-0.5 rounded bg-[#141414] text-neutral-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={() => setActiveModalProject(null)}
                className="w-full py-2.5 px-4 rounded-lg text-center font-medium text-xs text-white bg-neutral-900 hover:bg-neutral-800 transition-all"
              >
                Close Breakdown
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
