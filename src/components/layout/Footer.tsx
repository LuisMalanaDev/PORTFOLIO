"use client";

import React from "react";
import { RESUME_INFO } from "@/lib/mock-data";
import { Github, Mail, Phone, ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0e0e0e] border-t border-white/[0.06] text-[#8a8a8a] text-xs py-12">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left space-y-1">
          <span className="text-lg font-extrabold tracking-tight text-white block">
            Malana<span className="text-[#f05a1a]">.</span>
          </span>
          <p className="text-[11px] text-[#7a7a7a]">
            © {currentYear} {RESUME_INFO.fullName}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${RESUME_INFO.email}`}
            aria-label="Email"
            className="w-9 h-9 rounded-full bg-[#1a1a1a] hover:bg-[#f05a1a] text-neutral-300 hover:text-white flex items-center justify-center transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href={RESUME_INFO.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-9 h-9 rounded-full bg-[#1a1a1a] hover:bg-[#f05a1a] text-neutral-300 hover:text-white flex items-center justify-center transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="tel:09777705053"
            aria-label="Phone"
            className="w-9 h-9 rounded-full bg-[#1a1a1a] hover:bg-[#f05a1a] text-neutral-300 hover:text-white flex items-center justify-center transition-colors"
          >
            <Phone className="w-4 h-4" />
          </a>
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-9 h-9 rounded-full bg-[#1a1a1a] hover:bg-[#f05a1a] text-neutral-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
