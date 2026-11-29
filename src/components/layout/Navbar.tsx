"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Download } from "lucide-react";

const NAV_LINKS = [
  { name: "Home", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const id = NAV_LINKS[i].href.replace("#", "");
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#121212]/95 backdrop-blur-md border-b border-white/[0.06] py-3.5"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Brand Wordmark */}
        <Link
          href="/"
          className="text-xl font-extrabold tracking-tight text-white hover:opacity-90 transition-opacity"
        >
          Malana<span className="text-[#f05a1a]">.</span>
        </Link>

        {/* Center Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative text-xs font-medium tracking-wide transition-colors py-1.5 ${
                  isActive ? "text-white" : "text-[#9a9a9a] hover:text-white"
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#f05a1a]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="/Luis_Liam_Malana_Resume.pdf"
            download="Luis_Liam_Malana_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            title="Download Resume (PDF)"
            className="p-2 text-[#a0a0a0] hover:text-white transition-colors"
            aria-label="Download Resume PDF"
          >
            <Download className="w-4 h-4" />
          </a>

          <a
            href="#contact"
            className="px-5 py-2.5 rounded-[3px] bg-[#f05a1a] hover:bg-[#ff6b2b] text-white text-[11px] font-bold uppercase tracking-wider transition-colors"
          >
            Let&apos;s Talk
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-neutral-300 hover:text-white transition-colors"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#181818] border-t border-white/[0.06] mt-3 px-5 py-5 space-y-3 animate-fade-in">
          <div className="flex flex-col space-y-2">
            {NAV_LINKS.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[#f05a1a]"
                      : "text-neutral-300 hover:text-white"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>
          <div className="pt-3 border-t border-white/[0.06] flex gap-3">
            <a
              href="/Luis_Liam_Malana_Resume.pdf"
              download="Luis_Liam_Malana_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2.5 px-4 rounded-[3px] bg-[#242424] text-white text-xs font-semibold text-center"
            >
              Download CV
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 py-2.5 px-4 rounded-[3px] bg-[#f05a1a] text-white text-xs font-bold uppercase tracking-wider text-center"
            >
              Let&apos;s Talk
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
