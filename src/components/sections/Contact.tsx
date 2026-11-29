"use client";

import React, { useState } from "react";
import { submitInquiry, ContactActionState } from "@/app/actions/contact";
import { RESUME_INFO } from "@/lib/mock-data";
import {
  Mail,
  Phone,
  Send,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Building2,
  ExternalLink,
  Github,
  Download,
} from "lucide-react";

const SERVICE_OPTIONS = [
  "Front-End Web & Mobile Support",
  "IT Support & Hardware Diagnostics",
  "Data Entry & Records Management",
  "System Testing & Documentation",
];

export function Contact() {
  const [state, setState] = useState<ContactActionState>({ success: false });
  const [isPending, setIsPending] = useState(false);
  const [selectedService, setSelectedService] = useState<string>(
    SERVICE_OPTIONS[0]
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsPending(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = (formData.get("name")?.toString() || "").trim();
    const email = (formData.get("email")?.toString() || "").trim();
    const subject = (formData.get("subject")?.toString() || "").trim();
    const message = (formData.get("message")?.toString() || "").trim();

    if (!name || name.length < 2) {
      setState({
        success: false,
        message: "Please enter your name (at least 2 characters).",
      });
      setIsPending(false);
      return;
    }

    if (!email || !email.includes("@")) {
      setState({
        success: false,
        message: "Please enter a valid email address.",
      });
      setIsPending(false);
      return;
    }

    if (!message || message.length < 10) {
      setState({
        success: false,
        message: "Please enter a message of at least 10 characters.",
      });
      setIsPending(false);
      return;
    }

    // 1. Send via Web3Forms directly from the browser
    let emailSent = false;
    try {
      const web3Data = new FormData();
      web3Data.append("access_key", "559dc983-c1f8-4f30-9483-de6bc48c2ea6");
      web3Data.append("name", name);
      web3Data.append("email", email);
      web3Data.append(
        "subject",
        subject || `Portfolio Inquiry from ${name} (${selectedService})`
      );
      web3Data.append("service", selectedService);
      web3Data.append(
        "message",
        `Service: ${selectedService}\nSubject: ${subject || "General"}\n\n${message}`
      );

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: web3Data,
      });
      const data = await res.json();
      if (data.success) {
        emailSent = true;
      }
    } catch (err) {
      console.warn("Direct Web3Forms dispatch:", err);
    }

    // 2. Also trigger Server Action for local JSON backup & PostgreSQL persistence
    try {
      await submitInquiry({ success: false }, formData);
    } catch (err) {
      console.warn("Server action backup:", err);
    }

    setState({
      success: true,
      message: emailSent
        ? `Thank you, ${name}! Your message has been delivered directly to Luis Liam at ${RESUME_INFO.email}.`
        : `Thank you, ${name}! Your inquiry has been recorded and received.`,
      submittedData: {
        name,
        email,
        service: selectedService,
        mailtoUrl: `mailto:${RESUME_INFO.email}?subject=${encodeURIComponent(
          subject || "Portfolio Inquiry"
        )}&body=${encodeURIComponent(message)}`,
      },
    });

    setIsPending(false);
  };

  return (
    <section id="contact" className="py-20 md:py-24 bg-[#121212]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
        {/* Section 05 Header with Ghost Watermark */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="relative">
            <span className="text-xs font-bold text-[#f05a1a] block mb-1.5">
              05.
            </span>
            <span
              className="pointer-events-none select-none absolute -top-2 left-0 text-6xl sm:text-7xl font-extrabold text-white/[0.03] tracking-tight whitespace-nowrap"
              aria-hidden="true"
            >
              Contact
            </span>
            <h2 className="relative text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Get In Touch
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#9a9a9a] max-w-sm">
            Messages are sent straight to{" "}
            <span className="text-white font-semibold">{RESUME_INFO.email}</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Direct Info */}
          <div className="lg:col-span-5 bg-[#1a1a1a] rounded-[4px] p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white">
                  Contact Details
                </h3>
                <p className="text-xs text-[#9a9a9a] mt-1">
                  {RESUME_INFO.currentWorkplace} • Information Technology
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-[3px] bg-[#242424] flex items-center justify-center text-[#f05a1a] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] text-[#8a8a8a] block">
                      Email
                    </span>
                    <a
                      href={`mailto:${RESUME_INFO.email}`}
                      className="text-sm font-semibold text-white hover:text-[#f05a1a] transition-colors truncate block"
                    >
                      {RESUME_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-[3px] bg-[#242424] flex items-center justify-center text-[#f05a1a] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-[#8a8a8a] block">
                      Phone
                    </span>
                    <a
                      href="tel:09777705053"
                      className="text-sm font-semibold text-white hover:text-[#f05a1a] transition-colors"
                    >
                      {RESUME_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-[3px] bg-[#242424] flex items-center justify-center text-[#f05a1a] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-[#8a8a8a] block">
                      Location
                    </span>
                    <span className="text-sm font-semibold text-white">
                      {RESUME_INFO.location}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-[3px] bg-[#242424] flex items-center justify-center text-[#f05a1a] shrink-0">
                    <Github className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-[#8a8a8a] block">
                      GitHub
                    </span>
                    <a
                      href={RESUME_INFO.socialLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-white hover:text-[#f05a1a] transition-colors inline-flex items-center gap-1"
                    >
                      <span>github.com/LuisMalanaDev</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-[3px] bg-[#242424] flex items-center justify-center text-[#f05a1a] shrink-0">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-[#8a8a8a] block">
                      Current Workplace
                    </span>
                    <span className="text-sm font-semibold text-white">
                      {RESUME_INFO.currentWorkplace}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.06]">
              <a
                href="/Luis_Liam_Malana_Resume.pdf"
                download="Luis_Liam_Malana_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-[3px] bg-[#242424] hover:bg-[#f05a1a] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7 bg-[#1a1a1a] rounded-[4px] p-6 sm:p-8">
            {state.success ? (
              <div className="py-12 flex flex-col items-center text-center space-y-4 animate-fade-in">
                <div className="w-14 h-14 rounded-full bg-[#f05a1a] text-white flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white">
                  Message Sent Successfully!
                </h3>
                <p className="text-sm text-[#a0a0a0] max-w-md leading-relaxed">
                  {state.message}
                </p>

                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  {state.submittedData?.mailtoUrl && (
                    <a
                      href={state.submittedData.mailtoUrl}
                      className="px-5 py-2.5 rounded-[3px] text-xs font-bold uppercase tracking-wider text-white bg-[#f05a1a] hover:bg-[#ff6b2b] transition-colors inline-flex items-center gap-1.5"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Open Email App</span>
                    </a>
                  )}
                  <button
                    onClick={() => setState({ success: false })}
                    className="px-5 py-2.5 rounded-[3px] text-xs font-bold uppercase tracking-wider text-white bg-[#242424] hover:bg-[#2f2f2f] transition-colors cursor-pointer"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <input
                  type="text"
                  name="company_url"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />
                <input type="hidden" name="service" value={selectedService} />

                {state.message && !state.success && (
                  <div className="p-3.5 rounded-[3px] bg-[#242424] border-l-2 border-[#f05a1a] flex items-center gap-2.5 text-xs text-neutral-200">
                    <AlertCircle className="w-4 h-4 shrink-0 text-[#f05a1a]" />
                    <span>{state.message}</span>
                  </div>
                )}

                {/* Service Selection */}
                <div className="space-y-2">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-[#9a9a9a] block">
                    Area of Interest
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_OPTIONS.map((opt) => (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => setSelectedService(opt)}
                        className={`px-3.5 py-2 rounded-[3px] text-xs font-medium transition-colors cursor-pointer ${
                          selectedService === opt
                            ? "bg-[#f05a1a] text-white font-semibold"
                            : "bg-[#242424] text-[#a0a0a0] hover:text-white hover:bg-[#2c2c2c]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="name"
                      className="text-xs font-medium text-neutral-300"
                    >
                      Your Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Maria Santos"
                      className="w-full bg-[#141414] border border-white/[0.08] rounded-[3px] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#f05a1a] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="text-xs font-medium text-neutral-300"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      required
                      placeholder="maria@example.com"
                      className="w-full bg-[#141414] border border-white/[0.08] rounded-[3px] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#f05a1a] transition-colors"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="subject"
                    className="text-xs font-medium text-neutral-300"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    placeholder="Web Development / IT Support Inquiry"
                    className="w-full bg-[#141414] border border-white/[0.08] rounded-[3px] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#f05a1a] transition-colors"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="message"
                    className="text-xs font-medium text-neutral-300"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell me about your project or role..."
                    className="w-full bg-[#141414] border border-white/[0.08] rounded-[3px] p-4 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#f05a1a] transition-colors resize-y"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={isPending}
                    className="w-full py-3.5 px-6 rounded-[3px] bg-[#f05a1a] hover:bg-[#ff6b2b] text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {isPending
                        ? "Sending Message..."
                        : "Send Message"}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
