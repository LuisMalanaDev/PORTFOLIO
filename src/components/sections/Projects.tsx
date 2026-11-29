"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { REAL_PROJECTS, ProjectItem } from "@/lib/mock-data";
import {
  ArrowUpRight,
  X,
  ExternalLink,
  Github,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export function Projects() {
  const [activeModalProject, setActiveModalProject] =
    useState<ProjectItem | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [canScrollLeft, setCanScrollLeft] = useState<boolean>(false);
  const [canScrollRight, setCanScrollRight] = useState<boolean>(true);

  const updateScrollState = () => {
    if (!carouselRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
    setCanScrollLeft(scrollLeft > 15);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 15);

    const firstCard =
      carouselRef.current.querySelector<HTMLElement>("[data-card-item]");
    if (firstCard) {
      const cardWidth = firstCard.offsetWidth + 24; // gap-6 = 24px
      const calculatedIndex = Math.round(scrollLeft / cardWidth);
      setCurrentIndex(
        Math.max(0, Math.min(calculatedIndex, REAL_PROJECTS.length - 1))
      );
    }
  };

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, []);

  useEffect(() => {
    if (!activeModalProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveModalProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeModalProject]);

  const scrollPrev = () => {
    if (!carouselRef.current) return;
    const firstCard =
      carouselRef.current.querySelector<HTMLElement>("[data-card-item]");
    const cardWidth = firstCard ? firstCard.offsetWidth + 24 : 360;
    carouselRef.current.scrollBy({ left: -cardWidth, behavior: "smooth" });
  };

  const scrollNext = () => {
    if (!carouselRef.current) return;
    const firstCard =
      carouselRef.current.querySelector<HTMLElement>("[data-card-item]");
    const cardWidth = firstCard ? firstCard.offsetWidth + 24 : 360;
    carouselRef.current.scrollBy({ left: cardWidth, behavior: "smooth" });
  };

  const scrollToSlide = (index: number) => {
    if (!carouselRef.current) return;
    const firstCard =
      carouselRef.current.querySelector<HTMLElement>("[data-card-item]");
    const cardWidth = firstCard ? firstCard.offsetWidth + 24 : 360;
    carouselRef.current.scrollTo({
      left: index * cardWidth,
      behavior: "smooth",
    });
  };

  return (
    <section id="projects" className="py-20 md:py-24 bg-[#121212]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        {/* Section 02 Header with Ghost Watermark + Carousel Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="relative">
            <span className="text-xs font-bold text-[#f05a1a] block mb-1.5">
              02.
            </span>
            <span
              className="pointer-events-none select-none absolute -top-2 left-0 text-6xl sm:text-7xl font-extrabold text-white/[0.03] tracking-tight whitespace-nowrap"
              aria-hidden="true"
            >
              Projects
            </span>
            <h2 className="relative text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Projects
            </h2>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-3 self-start sm:self-end">
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[3px] bg-[#1a1a1a] text-xs font-mono text-neutral-300">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f05a1a]" />
              <span>
                {String(currentIndex + 1).padStart(2, "0")} /{" "}
                {String(REAL_PROJECTS.length).padStart(2, "0")}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={scrollPrev}
                disabled={!canScrollLeft}
                aria-label="Previous project"
                className="w-9 h-9 rounded-[3px] bg-[#202020] hover:bg-[#f05a1a] text-neutral-200 hover:text-white disabled:opacity-30 disabled:hover:bg-[#202020] disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={scrollNext}
                disabled={!canScrollRight}
                aria-label="Next project"
                className="w-9 h-9 rounded-[3px] bg-[#202020] hover:bg-[#f05a1a] text-neutral-200 hover:text-white disabled:opacity-30 disabled:hover:bg-[#202020] disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Snap Carousel */}
        <div className="relative">
          <div
            ref={carouselRef}
            onScroll={updateScrollState}
            className="overflow-x-auto scrollbar-none snap-x snap-mandatory flex gap-6 scroll-smooth pb-2"
          >
            {REAL_PROJECTS.map((project) => (
              <div
                key={project.id}
                data-card-item="true"
                onClick={() => setActiveModalProject(project)}
                className="w-[86vw] sm:w-[360px] md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex-shrink-0 snap-start group bg-[#1a1a1a] rounded-[4px] overflow-hidden cursor-pointer flex flex-col transition-transform duration-300 hover:-translate-y-1"
              >
                {/* Dark Thumbnail with Centered Orange Action Button */}
                <div className="relative h-56 w-full overflow-hidden bg-[#141414]">
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 86vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover opacity-75 group-hover:opacity-95 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-black/35 to-black/20" />

                  {/* Centered Orange Action Indicator */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-[#f05a1a]/90 group-hover:bg-[#f05a1a] group-hover:scale-110 text-white flex items-center justify-center shadow-[0_8px_24px_rgba(240,90,26,0.45)] transition-all duration-300">
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Category Label */}
                  <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-[2px] bg-[#121212]/85 text-[10px] font-bold uppercase tracking-wider text-neutral-200">
                    {project.category}
                  </span>
                </div>

                {/* Project Info */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    {project.client && (
                      <p className="text-[11px] font-semibold text-[#f05a1a] uppercase tracking-wider">
                        {project.client}
                      </p>
                    )}
                    <h3 className="text-base font-bold text-white group-hover:text-[#f05a1a] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-[#9a9a9a] leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
                    <span className="text-[11px] text-neutral-400 truncate">
                      {project.metrics}
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`${project.title} GitHub repository`}
                          title="View on GitHub"
                          className="p-1.5 rounded-[3px] bg-[#242424] hover:bg-[#f05a1a] text-neutral-300 hover:text-white transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`${project.title} Live Demo`}
                          title="Open Live App"
                          className="p-1.5 rounded-[3px] bg-[#242424] hover:bg-[#f05a1a] text-neutral-300 hover:text-white transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <span className="text-[11px] font-bold uppercase tracking-wider text-white group-hover:text-[#f05a1a] transition-colors">
                        Details →
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Indicator Dots */}
          <div className="flex items-center justify-center gap-2 pt-6">
            {REAL_PROJECTS.map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                onClick={() => scrollToSlide(dotIdx)}
                aria-label={`Go to project ${dotIdx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === dotIdx
                    ? "w-8 bg-[#f05a1a]"
                    : "w-2 bg-[#2e2e2e] hover:bg-[#555555]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Project Detail Modal */}
      {activeModalProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-fade-in"
          onClick={() => setActiveModalProject(null)}
        >
          <div
            className="max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-[4px] bg-[#1a1a1a] border border-white/[0.08] p-6 sm:p-8 space-y-5 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveModalProject(null)}
              className="absolute top-5 right-5 p-2 rounded-[3px] bg-[#242424] text-neutral-300 hover:text-white hover:bg-[#f05a1a] cursor-pointer transition-colors"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1 pr-10">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#f05a1a]">
                {activeModalProject.category}
                {activeModalProject.client
                  ? ` • ${activeModalProject.client}`
                  : ""}
              </span>
              <h3 className="text-2xl font-extrabold text-white">
                {activeModalProject.title}
              </h3>
              <p className="text-xs text-[#9a9a9a]">
                {activeModalProject.tagline}
              </p>
            </div>

            <div className="relative h-52 w-full rounded-[3px] overflow-hidden bg-[#121212]">
              <Image
                src={activeModalProject.imageUrl}
                alt={activeModalProject.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="space-y-1.5">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#f05a1a]">
                Overview
              </h4>
              <p className="text-sm text-neutral-300 leading-relaxed">
                {activeModalProject.description}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#f05a1a]">
                Key Contributions
              </h4>
              <ul className="space-y-1.5">
                {activeModalProject.highlights.map((highlight, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-neutral-300"
                  >
                    <span className="text-[#f05a1a] font-bold select-none">
                      •
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {activeModalProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-medium px-2.5 py-1 rounded-[2px] bg-[#242424] text-neutral-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {activeModalProject.githubUrl && (
                  <a
                    href={activeModalProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[3px] bg-[#242424] hover:bg-[#2f2f2f] text-xs font-semibold text-white transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                )}
                {activeModalProject.liveUrl && (
                  <a
                    href={activeModalProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[3px] bg-[#242424] hover:bg-[#2f2f2f] text-xs font-semibold text-white transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>

              <button
                onClick={() => setActiveModalProject(null)}
                className="px-6 py-2.5 rounded-[3px] bg-[#f05a1a] hover:bg-[#ff6b2b] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
