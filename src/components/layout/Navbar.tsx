"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { RESUME_INFO } from "@/lib/mock-data";
import { Badge } from "@/components/ui/Badge";
import { Menu, X, ArrowUpRight, Terminal, Download } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-200 px-4 sm:px-6 lg:px-8 pt-4">
      <div
        className={`max-w-6xl mx-auto rounded-xl transition-all duration-200 border ${
          isScrolled
            ? "bg-[#0a0a0a]/95 backdrop-blur-xl border-neutral-800 shadow-2xl shadow-black py-3 px-5"
            : "bg-[#0a0a0a]/70 backdrop-blur-md border-neutral-850 py-3.5 px-6"
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo / Brand */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus:outline-none"
          >
            <div className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white group-hover:border-neutral-700 transition-colors">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <span className="font-display font-bold text-base sm:text-lg uppercase tracking-tight text-white flex items-center gap-2">
                {RESUME_INFO.fullName}
              </span>
              <p className="text-[11px] text-neutral-400 hidden sm:block">
                IT Professional • City Government of Lucena
              </p>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs lg:text-sm font-medium text-neutral-400 hover:text-white px-3 py-1.5 rounded-lg hover:bg-neutral-900 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Status & Contact Action */}
          <div className="hidden sm:flex items-center gap-2.5">
            <Badge variant="default" dot size="sm" className="hidden lg:inline-flex">
              City of Lucena
            </Badge>

            <a
              href="/Luis_Liam_Malana_Resume.pdf"
              download="Luis_Liam_Malana_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700 transition-all active:scale-95"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-lg bg-white text-black hover:bg-neutral-200 transition-all active:scale-95"
            >
              Get in Touch
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-neutral-300 hover:text-white hover:bg-neutral-900 focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden pt-3 pb-2 border-t border-neutral-800 mt-3 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-neutral-300 hover:text-white hover:bg-neutral-900 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-2">
              <a
                href="/Luis_Liam_Malana_Resume.pdf"
                download="Luis_Liam_Malana_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-center py-2.5 px-4 text-xs font-medium rounded-lg bg-neutral-900 border border-neutral-800 text-white flex items-center justify-center gap-2"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Resume (PDF)</span>
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-center py-2.5 px-4 text-xs font-semibold rounded-lg bg-white text-black"
              >
                Get in Touch
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
