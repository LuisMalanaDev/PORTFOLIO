"use client";

import React from "react";
import { RESUME_INFO } from "@/lib/mock-data";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  ArrowUp,
  Terminal,
} from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] text-neutral-400 text-xs pt-14 pb-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10">
          {/* Brand & Summary */}
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#141414] flex items-center justify-center text-white">
                <Terminal className="w-4 h-4" />
              </div>
              <div>
                <span className="font-display font-bold text-base uppercase tracking-tight text-white block">
                  {RESUME_INFO.fullName}
                </span>
                <span className="text-[11px] text-neutral-500">
                  {RESUME_INFO.title} • {RESUME_INFO.currentWorkplace}
                </span>
              </div>
            </div>
            <p className="text-neutral-400 max-w-sm leading-relaxed text-xs">
              {RESUME_INFO.summary}
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href={`mailto:${RESUME_INFO.email}`}
                aria-label="Email Luis Liam Malana"
                className="w-8 h-8 rounded-lg bg-[#141414] flex items-center justify-center text-neutral-300 hover:text-white hover:bg-[#1c1c1c] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
              </a>
              <a
                href="tel:09777705053"
                aria-label="Call Luis Liam Malana"
                className="w-8 h-8 rounded-lg bg-[#141414] flex items-center justify-center text-neutral-300 hover:text-white hover:bg-[#1c1c1c] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
              </a>
              <a
                href={RESUME_INFO.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-8 h-8 rounded-lg bg-[#141414] flex items-center justify-center text-neutral-300 hover:text-white hover:bg-[#1c1c1c] transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
              <a
                href={RESUME_INFO.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-8 h-8 rounded-lg bg-[#141414] flex items-center justify-center text-neutral-300 hover:text-white hover:bg-[#1c1c1c] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="md:col-span-3 space-y-2">
            <h4 className="text-[11px] font-mono uppercase tracking-widest text-neutral-300">
              Quick Links
            </h4>
            <ul className="space-y-1.5 text-neutral-400">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-white transition-colors">
                  Experience & Education
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-white transition-colors">
                  Areas of Expertise
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-white transition-colors">
                  Capstone & Systems
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="/Luis_Liam_Malana_Resume.pdf"
                  download="Luis_Liam_Malana_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:underline transition-colors font-medium flex items-center gap-1 mt-1"
                >
                  <span>Download Resume (PDF)</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Location details */}
          <div className="md:col-span-3 space-y-2">
            <h4 className="text-[11px] font-mono uppercase tracking-widest text-neutral-300">
              Contact & Location
            </h4>
            <p className="text-neutral-400 leading-relaxed">
              {RESUME_INFO.location}
            </p>
            <p className="text-neutral-400 font-mono">
              {RESUME_INFO.phone}
            </p>
            <p className="text-neutral-400">
              {RESUME_INFO.email}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-neutral-500 text-[11px]">
          <div>
            © {currentYear} {RESUME_INFO.fullName}. All rights reserved.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#141414] hover:bg-[#1c1c1c] text-neutral-300 hover:text-white transition-all cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}
