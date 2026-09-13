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
  Database,
  ExternalLink,
  Github,
  Download,
  FileText,
} from "lucide-react";

export function Contact() {
  const [state, setState] = useState<ContactActionState>({ success: false });
  const [isPending, setIsPending] = useState(false);
  const [selectedService, setSelectedService] = useState<string>("Front-End Web & Mobile Support");

  const serviceOptions = [
    "Front-End Web & Mobile Support",
    "IT Support & Hardware Diagnostics",
    "Data Entry & Records Management",
    "System Testing & Documentation",
  ];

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
      web3Data.append("subject", subject || `Portfolio Inquiry from ${name} (${selectedService})`);
      web3Data.append("service", selectedService);
      web3Data.append("message", `Service: ${selectedService}\nSubject: ${subject || "General"}\n\n${message}`);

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
    <section id="contact" className="py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <p className="text-xs font-mono uppercase tracking-widest text-neutral-400">
            Get in Touch
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white">
            Contact Luis Liam
          </h2>
          <p className="text-sm text-neutral-400">
            Messages are automatically forwarded straight to <span className="text-white font-medium">liammalana12@gmail.com</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Direct Info with crisp outline */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 sm:p-7 rounded-xl bg-neutral-950 border border-neutral-800 space-y-5">
              <div>
                <h3 className="text-lg font-bold text-white">
                  Contact Information
                </h3>
                <p className="text-xs text-neutral-400 mt-1">
                  City Government of Lucena • Information Technology
                </p>
              </div>

              <div className="space-y-3.5 pt-1">
                <div className="flex items-center gap-3 text-xs sm:text-sm text-neutral-300">
                  <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-neutral-400 block">Direct Email</span>
                    <a
                      href={`mailto:${RESUME_INFO.email}`}
                      className="font-medium text-white hover:underline"
                    >
                      {RESUME_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs sm:text-sm text-neutral-300">
                  <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-neutral-400 block">Mobile Phone</span>
                    <a
                      href="tel:09777705053"
                      className="font-medium text-white hover:underline"
                    >
                      {RESUME_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs sm:text-sm text-neutral-300">
                  <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-neutral-400 block">Location</span>
                    <span className="font-medium text-white">
                      {RESUME_INFO.location}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs sm:text-sm text-neutral-300">
                  <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white shrink-0">
                    <Github className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-neutral-400 block">GitHub Profile</span>
                    <a
                      href={RESUME_INFO.socialLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-white hover:underline inline-flex items-center gap-1"
                    >
                      <span>github.com/LuisMalanaDev</span>
                      <ExternalLink className="w-3 h-3 text-neutral-400" />
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs sm:text-sm text-neutral-300">
                  <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white shrink-0">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-neutral-400 block">Current Workplace</span>
                    <span className="font-medium text-white">
                      {RESUME_INFO.currentWorkplace}
                    </span>
                  </div>
                </div>
              </div>

              {/* Download Resume Button */}
              <div className="pt-2 border-t border-neutral-900">
                <a
                  href="/Luis_Liam_Malana_Resume.pdf"
                  download="Luis_Liam_Malana_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-lg bg-white text-black hover:bg-neutral-200 text-xs font-semibold flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Official Resume (PDF)</span>
                </a>
              </div>

              {/* Email note */}
              <div className="p-3.5 rounded-lg bg-neutral-900/60 border border-neutral-850 flex items-center gap-3">
                <Database className="w-4 h-4 text-neutral-300 shrink-0" />
                <div className="text-[11px] text-neutral-400">
                  <span className="font-semibold text-neutral-200 block">
                    Connected to Web3Forms
                  </span>
                  Inquiries trigger instant notifications to your Gmail inbox.
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form with crisp outline */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-xl bg-neutral-950 border border-neutral-800">
              {state.success ? (
                <div className="py-10 flex flex-col items-center text-center space-y-3 animate-fade-in">
                  <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-300 max-w-md leading-relaxed">
                    {state.message}
                  </p>

                  <div className="pt-3 flex flex-wrap justify-center gap-2">
                    {state.submittedData?.mailtoUrl && (
                      <a
                        href={state.submittedData.mailtoUrl}
                        className="px-4 py-2.5 rounded-lg text-xs font-semibold text-black bg-white hover:bg-neutral-200 transition-colors flex items-center gap-1.5"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Open in Email App</span>
                        <ExternalLink className="w-3 h-3 ml-0.5" />
                      </a>
                    )}
                    <button
                      onClick={() => setState({ success: false })}
                      className="px-4 py-2.5 rounded-lg text-xs font-semibold text-neutral-300 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 transition-colors"
                    >
                      Send Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Honeypot field */}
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
                    <div className="p-3 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center gap-2.5 text-xs text-neutral-200">
                      <AlertCircle className="w-4 h-4 shrink-0 text-white" />
                      <span>{state.message}</span>
                    </div>
                  )}

                  {/* Service Selection Pills with crisp borders */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 font-mono">
                      Service / Area of Interest
                    </label>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {serviceOptions.map((opt) => (
                        <button
                          type="button"
                          key={opt}
                          onClick={() => setSelectedService(opt)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                            selectedService === opt
                              ? "bg-white text-black font-semibold border border-white"
                              : "bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Name & Email with crisp borders */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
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
                        className="w-full bg-[#0a0a0a] border border-neutral-800 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-white transition-colors"
                      />
                    </div>

                    <div className="space-y-1">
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
                        className="w-full bg-[#0a0a0a] border border-neutral-800 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-white transition-colors"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1">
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
                      className="w-full bg-[#0a0a0a] border border-neutral-800 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1">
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
                      placeholder="Enter your message or project details here..."
                      className="w-full bg-[#0a0a0a] border border-neutral-800 rounded-lg p-3.5 text-xs sm:text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-white transition-colors resize-y"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={isPending}
                      className="w-full py-3 px-5 rounded-lg bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      <Send className="w-4 h-4" />
                      <span>{isPending ? "Delivering Message..." : "Send Message to Luis Liam"}</span>
                    </button>
                    <p className="text-[11px] text-center text-neutral-500 mt-2">
                      Delivered directly to <strong className="text-neutral-300">liammalana12@gmail.com</strong>.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
