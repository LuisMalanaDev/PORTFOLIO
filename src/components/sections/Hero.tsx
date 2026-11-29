"use client";

import React from "react";
import Image from "next/image";
import { RESUME_INFO } from "@/lib/mock-data";
import { Github, Mail, Phone, Download } from "lucide-react";

export function Hero() {
  return (
    <section
      id="about"
      className="relative min-h-[620px] lg:min-h-[700px] flex items-center overflow-hidden bg-[#121212]"
    >
      {/* Subtle Seamless Studio Backlight (No Hard Edges) */}
      <div
        className="absolute inset-0 pointer-events-none select-none"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_65%_at_68%_45%,rgba(255,255,255,0.065)_0%,rgba(240,90,26,0.03)_38%,transparent_72%)]" />
      </div>

      {/* Transparent Cutout Portrait Anchored Cleanly on the Right */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="relative w-full h-full max-w-6xl mx-auto">
          <div className="absolute right-[-6%] sm:right-[-2%] md:right-0 bottom-0 top-14 sm:top-12 w-[85%] sm:w-[68%] md:w-[60%] lg:w-[56%]">
            <Image
              src="/luis-portrait.png"
              alt={RESUME_INFO.fullName}
              fill
              priority
              sizes="(max-width: 768px) 85vw, 56vw"
              className="object-contain object-bottom brightness-[0.94] contrast-[1.04] drop-shadow-[0_20px_50px_rgba(0,0,0,0.75)]"
            />
          </div>
        </div>

        {/* Gentle Left Readability Fade (mobile/tablet) + Seamless Bottom Fade */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#121212] via-[#121212]/70 md:via-[#121212]/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#121212] via-[#121212]/60 to-transparent" />
      </div>

      {/* Left-aligned Editorial Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full pt-28 pb-20 md:pt-32 md:pb-24">
        <div className="max-w-xl space-y-6">
          {/* Orange Eyebrow */}
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#f05a1a]">
            Hello, My Name Is
          </p>

          {/* Bold Stacked Two-Line Name */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.03] text-white">
            Luis Liam
            <br />
            Malana
          </h1>

          {/* Crisp Uppercase Role Subtitle */}
          <p className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.16em] text-neutral-300 leading-relaxed">
            I&apos;m a Front-End Developer &amp; IT Support Specialist
            <span className="block text-[11px] text-neutral-400 mt-1 normal-case tracking-normal">
              Currently serving at {RESUME_INFO.currentWorkplace} • Lucena City, Philippines
            </span>
          </p>

          {/* 4 Circular Dark Social & Quick Action Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <a
              href={`mailto:${RESUME_INFO.email}`}
              aria-label="Email Luis Liam Malana"
              title={RESUME_INFO.email}
              className="w-10 h-10 rounded-full bg-[#242424]/90 hover:bg-[#f05a1a] text-neutral-200 hover:text-white flex items-center justify-center transition-colors duration-200"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={RESUME_INFO.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              title="GitHub — LuisMalanaDev"
              className="w-10 h-10 rounded-full bg-[#242424]/90 hover:bg-[#f05a1a] text-neutral-200 hover:text-white flex items-center justify-center transition-colors duration-200"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="tel:09777705053"
              aria-label="Call Luis Liam Malana"
              title={RESUME_INFO.phone}
              className="w-10 h-10 rounded-full bg-[#242424]/90 hover:bg-[#f05a1a] text-neutral-200 hover:text-white flex items-center justify-center transition-colors duration-200"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href="/Luis_Liam_Malana_Resume.pdf"
              download="Luis_Liam_Malana_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download Resume PDF"
              title="Download Resume (PDF)"
              className="w-10 h-10 rounded-full bg-[#242424]/90 hover:bg-[#f05a1a] text-neutral-200 hover:text-white flex items-center justify-center transition-colors duration-200"
            >
              <Download className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
