"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import emailjs from "@emailjs/browser";
import { Mail, MapPin, Send, CheckCircle, AlertCircle } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(20, "Message must be at least 20 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" as const },
  transition: { duration: 0.5, ease: "easeOut" as const, delay },
});

const GITHUB_SVG = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12 24 5.37 18.63 0 12 0z" />
  </svg>
);

const LINKEDIN_SVG = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const CONTACT_CARDS: Array<{
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string | null;
  iconBg: string;
  iconBorder: string;
  iconColor: string;
}> = [
  {
    icon: <Mail className="h-[18px] w-[18px]" />,
    label: "Email",
    value: "fewzfewzan@gmail.com",
    href: "mailto:fewzfewzan@gmail.com",
    iconBg: "rgba(6,182,212,0.1)",
    iconBorder: "rgba(6,182,212,0.2)",
    iconColor: "#06b6d4",
  },
  {
    icon: GITHUB_SVG,
    label: "GitHub",
    value: "github.com/fewzfewz",
    href: "https://github.com/fewzfewz",
    iconBg: "rgba(139,92,246,0.1)",
    iconBorder: "rgba(139,92,246,0.2)",
    iconColor: "#8b5cf6",
  },
  {
    icon: LINKEDIN_SVG,
    label: "LinkedIn",
    value: "Fewzan Abdulkerim",
    href: "https://linkedin.com/in/fewzan-abdulkerim-7b8204299",
    iconBg: "rgba(59,130,246,0.1)",
    iconBorder: "rgba(59,130,246,0.2)",
    iconColor: "#3b82f6",
  },
  {
    icon: <MapPin className="h-[18px] w-[18px]" />,
    label: "Location",
    value: "Addis Ababa, Ethiopia · Remote OK",
    href: null,
    iconBg: "rgba(52,211,153,0.1)",
    iconBorder: "rgba(52,211,153,0.2)",
    iconColor: "#34d399",
  },
];

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      await emailjs.send(
        "service_06hx5pe",
        "template_6o7a2p9",
        {
          from_name: data.name,
          from_email: data.email,
          to_email: "fewzfewzan@gmail.com",
          title: data.subject,
          message: data.message,
        },
        "VpvV-kcW8yu3NwMOs",
      );
      setSubmitStatus("success");
      reset();
      setTimeout(() => setSubmitStatus("idle"), 5000);
    } catch {
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus("idle"), 4000);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Replace YOUR_SERVICE_ID, YOUR_TEMPLATE_ID, YOUR_PUBLIC_KEY
  // with values from https://emailjs.com after creating a free account

  const fields: Array<{
    name: keyof ContactFormData;
    label: string;
    placeholder: string;
    type: "text" | "email" | "textarea";
    colSpan?: "half" | "full";
  }> = [
    { name: "name", label: "Your Name", placeholder: "Abebe Bekele", type: "text", colSpan: "half" },
    { name: "email", label: "Email Address", placeholder: "abebe@example.com", type: "email", colSpan: "half" },
    { name: "subject", label: "Subject", placeholder: "Project collaboration / Job opportunity / ...", type: "text", colSpan: "full" },
    { name: "message", label: "Message", placeholder: "Tell me about your project or opportunity...", type: "textarea", colSpan: "full" },
  ];

  return (
    <section id="contact" className="relative py-24 px-6 md:px-12 lg:px-24 overflow-hidden bg-background">
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(at 30% 50%, rgba(6,182,212,0.06) 0px, transparent 55%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16">
          {/* Left Column: Heading & Contact Cards (Slides in from Left) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3">
              <span className="font-sans text-xs font-semibold tracking-widest text-[#06b6d4]">
                GET IN TOUCH
              </span>
              <span className="h-px w-12 bg-[#06b6d4]" />
            </div>
            <h2
              className="mt-4 font-display text-4xl font-bold text-slate-900 dark:text-white md:text-5xl"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Let&apos;s build
              <br />
              something{" "}
              <span className="text-[#06b6d4]">great</span>.
            </h2>
            <p className="mt-4 font-sans text-base text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm">
              I&apos;m currently open to remote full-stack and blockchain roles,
              freelance contracts, and interesting collaborations. If you have
              something in mind — reach out.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 inline-flex items-center gap-3 rounded-full px-4 py-2"
              style={{
                background: "var(--glass-bg)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(34,197,94,0.2)",
              }}
            >
              <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
              <span className="font-sans text-sm text-slate-600 dark:text-slate-300">
                Available for new opportunities
              </span>
            </motion.div>

            <div className="mt-8 space-y-3">
              {CONTACT_CARDS.map((card, i) => {
                const content = (
                  <div
                    className="flex items-center gap-4 rounded-xl p-4 transition-all duration-150 hover:scale-[1.01]"
                    style={{
                      background: "var(--glass-bg)",
                      backdropFilter: "blur(12px)",
                      WebkitBackdropFilter: "blur(12px)",
                      border: "1px solid var(--glass-border)",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.borderColor = "var(--glass-border-hover)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.borderColor = "var(--glass-border)")
                    }
                  >
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-xl"
                      style={{
                        background: card.iconBg,
                        border: `1px solid ${card.iconBorder}`,
                        color: card.iconColor,
                      }}
                    >
                      {card.icon}
                    </div>
                    <div>
                      <div className="font-sans text-xs text-slate-500">
                        {card.label}
                      </div>
                      <div className="font-sans text-sm text-slate-700 dark:text-slate-200">
                        {card.value}
                      </div>
                    </div>
                  </div>
                );

                return (
                  <motion.div
                    key={card.label}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.1, ease: "easeOut" }}
                  >
                    {card.href ? (
                      <a
                        href={card.href}
                        target={card.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                      >
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </motion.div>
                );
              })}
            </div>

            <p className="mt-6 font-sans text-xs text-slate-500">
              ⚡ Typically respond within 24 hours
            </p>
          </motion.div>

          {/* Right Column: Contact Form (Slides in from Right) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="mt-12 lg:mt-0"
          >
            <div
              className="rounded-2xl p-8"
              style={{
                background: "var(--glass-bg)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: "1px solid var(--glass-border)",
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {fields.map((field) => {
                  const error = errors[field.name];
                  const inputClass =
                    "w-full rounded-xl px-4 py-3 font-sans text-sm transition-all duration-150 outline-none placeholder:text-slate-600";
                  const baseStyle: React.CSSProperties = {
                    background: "var(--glass-bg)",
                    border: `1px solid ${error ? "rgba(239,68,68,0.5)" : "rgba(255,255,255,0.08)"}`,
                    color: "var(--input-text, #1e293b)",
                  };
                  const focusStyle =
                    "focus:border-cyan-500/50 focus:shadow-[0_0_0_3px_rgba(6,182,212,0.08)]";

                  return (
                    <div
                      key={field.name}
                      className={
                        field.colSpan === "full" ? "sm:col-span-2" : ""
                      }
                    >
                      <label className="block font-sans text-sm text-slate-400 mb-1.5">
                        {field.label}
                      </label>
                      {field.type === "textarea" ? (
                        <textarea
                          rows={5}
                          {...register(field.name)}
                          placeholder={field.placeholder}
                          className={`${inputClass} resize-none ${focusStyle}`}
                          style={baseStyle}
                        />
                      ) : (
                        <input
                          type={field.type}
                          {...register(field.name)}
                          placeholder={field.placeholder}
                          className={`${inputClass} ${focusStyle}`}
                          style={baseStyle}
                        />
                      )}
                      {error && (
                        <div className="mt-1 flex items-center gap-1 font-sans text-xs text-red-400">
                          <AlertCircle className="h-3 w-3" />
                          {error.message}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <motion.button
                onClick={handleSubmit(onSubmit)}
                disabled={isSubmitting}
                whileTap={submitStatus === "idle" ? { scale: 0.98 } : {}}
                data-cursor-label="Send Message"
                className="mt-5 w-full rounded-xl py-3.5 font-sans text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all duration-150"
                style={
                  submitStatus === "success"
                    ? { background: "#22c55e", color: "#0a0f1e" }
                    : submitStatus === "error"
                      ? { background: "rgba(239,68,68,0.8)", color: "#fff" }
                      : {
                          background: "#06b6d4",
                          color: "#0a0f1e",
                        }
                }
                onMouseEnter={(e) => {
                  if (submitStatus === "idle" && !isSubmitting)
                    e.currentTarget.style.filter = "brightness(1.1)";
                }}
                onMouseLeave={(e) => {
                  if (submitStatus === "idle")
                    e.currentTarget.style.filter = "brightness(1)";
                }}
              >
                {isSubmitting ? (
                  <>
                    <span
                      className="h-4 w-4 rounded-full border-2 border-white/20 border-t-white animate-spin"
                    />
                    Sending...
                  </>
                ) : submitStatus === "success" ? (
                  <>
                    <CheckCircle className="h-4 w-4" />
                    Message Sent!
                  </>
                ) : submitStatus === "error" ? (
                  <>Failed — Try Again</>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </motion.button>

              <p className="mt-3 font-sans text-xs text-slate-600 text-center">
                🔒 Your information is never shared or stored.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
