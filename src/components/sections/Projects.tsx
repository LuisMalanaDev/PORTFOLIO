"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { REAL_PROJECTS, ProjectItem } from "@/lib/mock-data";
import {
  ExternalLink,
  Github,
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [canScrollLeft, setCanScrollLeft] = useState<boolean>(false);
  const [canScrollRight, setCanScrollRight] = useState<boolean>(true);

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

  const isCarousel = filteredProjects.length > 2;

  const updateScrollState = () => {
    if (!carouselRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
    setCanScrollLeft(scrollLeft > 15);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 15);

    const firstCard = carouselRef.current.querySelector<HTMLElement>("[data-card-item]");
    if (firstCard) {
      const cardWidth = firstCard.offsetWidth + 24; // 24px is gap-6
      const calculatedIndex = Math.round(scrollLeft / cardWidth);
      setCurrentIndex(Math.min(calculatedIndex, filteredProjects.length - 1));
    }
  };

  useEffect(() => {
    updateScrollState();
  }, [filteredProjects]);

  const handleCategorySelect = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentIndex(0);
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  const scrollPrev = () => {
    if (!carouselRef.current) return;
    const firstCard = carouselRef.current.querySelector<HTMLElement>("[data-card-item]");
    const cardWidth = firstCard ? firstCard.offsetWidth + 24 : 360;
    carouselRef.current.scrollBy({ left: -cardWidth, behavior: "smooth" });
  };

  const scrollNext = () => {
    if (!carouselRef.current) return;
    const firstCard = carouselRef.current.querySelector<HTMLElement>("[data-card-item]");
    const cardWidth = firstCard ? firstCard.offsetWidth + 24 : 360;
    carouselRef.current.scrollBy({ left: cardWidth, behavior: "smooth" });
  };

  const scrollToSlide = (index: number) => {
    if (!carouselRef.current) return;
    const firstCard = carouselRef.current.querySelector<HTMLElement>("[data-card-item]");
    const cardWidth = firstCard ? firstCard.offsetWidth + 24 : 360;
    carouselRef.current.scrollTo({ left: index * cardWidth, behavior: "smooth" });
  };

  return (
    <section id="projects" className="py-20 border-b border-neutral-900 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-mono uppercase tracking-widest text-neutral-400">
              Selected Works & Capstone
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white">
              Featured Systems & Projects
            </h2>
            <p className="text-sm text-neutral-400">
              Production systems engineered for Ramaland, Quezon Provincial Police Office, and local government.
            </p>
          </div>

          {/* Filter Tabs with crisp borders */}
          <div className="flex flex-wrap gap-1 p-1.5 bg-neutral-950/80 backdrop-blur-md rounded-xl border border-neutral-800">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategorySelect(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-white text-black font-bold shadow-sm"
                    : "text-neutral-400 hover:text-white hover:bg-neutral-900/60"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Carousel Header Controls (Visible when more than 2 items) */}
        {isCarousel && (
          <div className="flex items-center justify-between pb-4 pt-1 border-b border-neutral-900/80 mb-6">
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              <span>
                Browsing {currentIndex + 1} of {filteredProjects.length}
              </span>
              <span className="text-neutral-600 hidden sm:inline">• Horizontal Carousel</span>
            </div>

            {/* Prev / Next Navigation Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={scrollPrev}
                disabled={!canScrollLeft}
                aria-label="Previous project"
                className="p-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-95 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={scrollNext}
                disabled={!canScrollRight}
                aria-label="Next project"
                className="p-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-95 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Projects Viewport: Horizontal Carousel (>2 items) OR Static Grid (<=2 items) */}
        {isCarousel ? (
          <div className="relative">
            <div
              ref={carouselRef}
              onScroll={updateScrollState}
              className="overflow-x-auto scrollbar-none snap-x snap-mandatory flex gap-6 scroll-smooth pb-4 px-0.5"
            >
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  data-card-item="true"
                  className="w-[86vw] sm:w-[420px] md:w-[calc(50%-12px)] flex-shrink-0 snap-start rounded-2xl border border-neutral-800/90 bg-neutral-950/80 backdrop-blur-md overflow-hidden flex flex-col group transition-all duration-300 hover:border-neutral-600 hover:shadow-2xl hover:shadow-black/70 hover:-translate-y-1"
                >
                  {/* Image / Preview Mockup */}
                  <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-neutral-900 border-b border-neutral-800/80">
                    <Image
                      src={project.imageUrl}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 86vw, 50vw"
                      className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 opacity-80 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/35 to-transparent" />

                    {/* Featured / Category Badges */}
                    <div className="absolute top-3 right-3 flex items-center gap-1.5">
                      {project.featured && (
                        <span className="bg-white text-black text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md shadow-sm">
                          Featured
                        </span>
                      )}
                      <span className="bg-black/90 border border-neutral-800 text-[10px] font-mono font-semibold text-neutral-300 uppercase tracking-wider px-2 py-0.5 rounded-md backdrop-blur-md">
                        {project.category}
                      </span>
                    </div>

                    {/* Client Pill */}
                    {project.client && (
                      <div className="absolute bottom-3 left-3 bg-neutral-950/90 border border-neutral-800 text-xs font-medium text-neutral-200 px-3 py-1 rounded-md backdrop-blur-md">
                        {project.client}
                      </div>
                    )}
                  </div>

                  {/* Project Card Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-white group-hover:text-neutral-100 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs font-mono text-neutral-400 font-medium line-clamp-1">
                        {project.tagline}
                      </p>
                      <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed line-clamp-2 pt-1">
                        {project.description}
                      </p>
                    </div>

                    <div className="space-y-3.5 pt-1">
                      {/* Metric Tag */}
                      {project.metrics && (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-neutral-900/80 border border-neutral-800 text-[11px] font-mono text-neutral-300">
                          <Sparkles className="w-3 h-3 text-white" />
                          <span>{project.metrics}</span>
                        </div>
                      )}

                      {/* Tech Badges */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-mono bg-neutral-900 border border-neutral-800 text-neutral-300 px-2 py-0.5 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Actions & Links */}
                      <div className="flex items-center justify-between pt-3 border-t border-neutral-800/80">
                        <button
                          onClick={() => setActiveModalProject(project)}
                          className="text-xs font-semibold text-white hover:text-neutral-300 flex items-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <span>Key Highlights</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>

                        <div className="flex items-center gap-2">
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} repository`}
                              className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white border border-neutral-800 transition-colors"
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
                              className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white border border-neutral-800 transition-colors"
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

            {/* Pagination Indicator Dots */}
            <div className="flex items-center justify-center gap-2 pt-4">
              {filteredProjects.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={() => scrollToSlide(dotIdx)}
                  aria-label={`Go to slide ${dotIdx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === dotIdx
                      ? "w-7 bg-white"
                      : "w-2 bg-neutral-700 hover:bg-neutral-500"
                  }`}
                />
              ))}
            </div>
          </div>
        ) : (
          /* Static Grid Layout for Categories with <= 2 Items */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="rounded-2xl border border-neutral-800/90 bg-neutral-950/80 backdrop-blur-md overflow-hidden flex flex-col group transition-all duration-300 hover:border-neutral-600 hover:shadow-2xl hover:shadow-black/70 hover:-translate-y-1"
              >
                {/* Image / Preview Mockup */}
                <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-neutral-900 border-b border-neutral-800/80">
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/35 to-transparent" />

                  {/* Badges */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5">
                    {project.featured && (
                      <span className="bg-white text-black text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md shadow-sm">
                        Featured
                      </span>
                    )}
                    <span className="bg-black/90 border border-neutral-800 text-[10px] font-mono font-semibold text-neutral-300 uppercase tracking-wider px-2 py-0.5 rounded-md backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>

                  {/* Client Pill */}
                  {project.client && (
                    <div className="absolute bottom-3 left-3 bg-neutral-950/90 border border-neutral-800 text-xs font-medium text-neutral-200 px-3 py-1 rounded-md backdrop-blur-md">
                      {project.client}
                    </div>
                  )}
                </div>

                {/* Project Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-white group-hover:text-neutral-100 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-neutral-400 font-medium line-clamp-1">
                      {project.tagline}
                    </p>
                    <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed line-clamp-2 pt-1">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-3.5 pt-1">
                    {/* Metric Tag */}
                    {project.metrics && (
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-neutral-900/80 border border-neutral-800 text-[11px] font-mono text-neutral-300">
                        <Sparkles className="w-3 h-3 text-white" />
                        <span>{project.metrics}</span>
                      </div>
                    )}

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono bg-neutral-900 border border-neutral-800 text-neutral-300 px-2 py-0.5 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Actions & Links */}
                    <div className="flex items-center justify-between pt-3 border-t border-neutral-800/80">
                      <button
                        onClick={() => setActiveModalProject(project)}
                        className="text-xs font-semibold text-white hover:text-neutral-300 flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <span>Key Highlights</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-center gap-2">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} repository`}
                            className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white border border-neutral-800 transition-colors"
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
                            className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white border border-neutral-800 transition-colors"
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
        )}
      </div>

      {/* Project Detail Modal with crisp border and modern blur */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in">
          <div className="max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-2xl border border-neutral-800 bg-[#0a0a0a] p-6 sm:p-8 space-y-5 relative shadow-2xl shadow-black">
            <button
              onClick={() => setActiveModalProject(null)}
              className="absolute top-5 right-5 p-2 rounded-lg bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800 cursor-pointer transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                {activeModalProject.category} {activeModalProject.client ? `• ${activeModalProject.client}` : ""}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
                {activeModalProject.title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 font-medium font-mono">
                {activeModalProject.tagline}
              </p>
            </div>

            <div className="relative h-56 w-full rounded-xl overflow-hidden border border-neutral-800">
              <Image
                src={activeModalProject.imageUrl}
                alt={activeModalProject.title}
                fill
                className="object-cover grayscale"
              />
            </div>

            <div className="space-y-1.5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 font-mono">
                System Overview
              </h4>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                {activeModalProject.description}
              </p>
            </div>

            <div className="space-y-1.5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 font-mono">
                Core Contributions & Impact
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

            <div className="space-y-1.5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 font-mono">
                Technologies
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {activeModalProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-neutral-900 border border-neutral-800 text-neutral-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-neutral-800">
              <button
                onClick={() => setActiveModalProject(null)}
                className="w-full py-2.5 px-4 rounded-xl text-center font-semibold text-xs text-white bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 transition-all cursor-pointer"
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
