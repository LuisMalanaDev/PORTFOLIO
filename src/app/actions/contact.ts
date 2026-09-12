"use server";

import { prisma } from "@/lib/prisma";
import fs from "fs/promises";
import path from "path";

export interface ContactActionState {
  success: boolean;
  message?: string;
  errors?: Record<string, string>;
  submittedData?: {
    name: string;
    email: string;
    service?: string;
    mailtoUrl?: string;
  };
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DESTINATION_EMAIL = "liammalana12@gmail.com";

export async function submitInquiry(
  prevState: ContactActionState,
  formData: FormData
): Promise<ContactActionState> {
  // Honeypot anti-spam check
  const honeypot = formData.get("company_url");
  if (honeypot && typeof honeypot === "string" && honeypot.length > 0) {
    return {
      success: true,
      message: "Thank you for reaching out! Your message has been received.",
    };
  }

  const name = (formData.get("name")?.toString() || "").trim();
  const email = (formData.get("email")?.toString() || "").trim();
  const subject = (formData.get("subject")?.toString() || "").trim();
  const service = (formData.get("service")?.toString() || "").trim();
  const message = (formData.get("message")?.toString() || "").trim();

  const errors: Record<string, string> = {};

  if (!name || name.length < 2) {
    errors.name = "Please provide your name (at least 2 characters).";
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    errors.email = "Please provide a valid email address.";
  }

  if (!message || message.length < 10) {
    errors.message = "Please include a message (at least 10 characters).";
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      errors,
      message: "Please complete all required fields before submitting.",
    };
  }

  const emailSubject = subject || `New Portfolio Inquiry from ${name} (${service || "General"})`;
  const emailBody = `New Inquiry from Portfolio Website:
----------------------------------------
Sender Name: ${name}
Sender Email: ${email}
Service Requested: ${service || "Not specified"}
Subject: ${subject || "General Inquiry"}

Message:
${message}
----------------------------------------
Sent via portfolio contact form.`;

  // Pre-formatted mailto URL for direct client-side email trigger if needed
  const mailtoUrl = `mailto:${DESTINATION_EMAIL}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(emailBody)}`;

  const inquiryRecord = {
    id: `inq_${Date.now()}`,
    name,
    email,
    subject: subject || null,
    service: service || null,
    message,
    createdAt: new Date().toISOString(),
  };

  // 1. Always record in local file database (data/inquiries.json)
  try {
    const dataDir = path.join(process.cwd(), "data");
    const filePath = path.join(dataDir, "inquiries.json");
    await fs.mkdir(dataDir, { recursive: true });

    let existingInquiries = [];
    try {
      const fileData = await fs.readFile(filePath, "utf-8");
      existingInquiries = JSON.parse(fileData);
    } catch {
      existingInquiries = [];
    }

    existingInquiries.unshift(inquiryRecord);
    await fs.writeFile(filePath, JSON.stringify(existingInquiries, null, 2), "utf-8");
  } catch (fsErr) {
    console.error("Local file storage error:", fsErr);
  }

  // 2. Email Forwarding Dispatcher
  let emailDispatched = false;
  const web3Key = process.env.WEB3FORMS_ACCESS_KEY;
  const resendKey = process.env.RESEND_API_KEY;

  if (web3Key && web3Key.trim().length > 0) {
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3Key,
          name,
          email,
          subject: emailSubject,
          from_name: `${name} (Portfolio Inquiry)`,
          message: emailBody,
        }),
      });

      const resJson = await response.json();
      if (resJson.success) {
        emailDispatched = true;
        console.log("Email forwarded to liammalana12@gmail.com via Web3Forms!");
      }
    } catch (emailErr) {
      console.error("Web3Forms email dispatch error:", emailErr);
    }
  } else if (resendKey && resendKey.trim().length > 0) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: "Portfolio <onboarding@resend.dev>",
          to: [DESTINATION_EMAIL],
          reply_to: email,
          subject: emailSubject,
          text: emailBody,
        }),
      });

      if (response.ok) {
        emailDispatched = true;
        console.log("Email forwarded to liammalana12@gmail.com via Resend!");
      }
    } catch (resendErr) {
      console.error("Resend dispatch error:", resendErr);
    }
  }

  // 3. Attempt saving to PostgreSQL via Prisma ORM
  try {
    await prisma.inquiry.create({
      data: {
        name,
        email,
        subject: subject || null,
        service: service || null,
        message,
      },
    });
  } catch (prismaErr) {
    console.log("PostgreSQL server offline, recorded in local backup.");
  }

  return {
    success: true,
    message: emailDispatched
      ? `Thank you! Your message has been sent directly to Luis Liam at ${DESTINATION_EMAIL}.`
      : `Thank you, ${name}! Your inquiry has been logged. You can also send it directly to ${DESTINATION_EMAIL}.`,
    submittedData: {
      name,
      email,
      service,
      mailtoUrl,
    },
  };
}
