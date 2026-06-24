"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  Code2,
  Download,
  ChevronRight,
  ArrowRight,
} from "lucide-react";

type TimelineItem = {
  id: string;
  type: "work" | "education" | "project";
  title: string;
  organization: string;
  location: string;
  period: string;
  current: boolean;
  description: string;
  highlights: string[];
  tech?: string[];
  color: string;
};

const timelineItems: TimelineItem[] = [
  {
    id: "allcan",
    type: "work",
    title: "Co-Founder & Technical Lead",
    organization: "AllCan",
    location: "Addis Ababa, Ethiopia",
    period: "2023 — Present",
    current: true,
    description:
      "Co-founded a software startup and served as the sole technical lead. Responsible for all engineering decisions from system architecture to production deployment.",
    highlights: [
      "Designed and built the full system architecture from zero",
      "Led a cross-functional development team",
      "Shipped a multi-role platform to real users",
      "Handled backend API design, database modeling, and DevOps",
    ],
    tech: ["NestJS", "Next.js", "PostgreSQL", "Docker", "Prisma"],
    color: "#06b6d4",
  },
  {
    id: "freelance",
    type: "work",
    title: "Freelance Full-Stack Developer",
    organization: "Independent",
    location: "Remote",
    period: "2022 — Present",
    current: true,
    description:
      "Took on freelance and contract projects ranging from full-stack web applications to backend system design and cPanel deployments.",
    highlights: [
      "Built and deployed AlFerid — a Quran learning platform",
      "Resolved complex LiteSpeed/Passenger routing conflicts",
      "Managed full deployment pipeline on shared hosting environments",
      "Delivered projects end-to-end from design to production",
    ],
    tech: ["Next.js", "Express", "NextAuth", "cPanel", "JWT"],
    color: "#8b5cf6",
  },
  {
    id: "nebula",
    type: "project",
    title: "Nebula Blockchain — Independent Research",
    organization: "Personal Project",
    location: "Addis Ababa, Ethiopia",
    period: "2023",
    current: false,
    description:
      "Independently researched and built a proof-of-work blockchain from scratch in Rust to deeply understand how blockchain systems work at the protocol level.",
    highlights: [
      "Implemented custom proof-of-work consensus mechanism",
      "Built P2P node networking and peer discovery",
      "Designed UTXO-based transaction model",
      "Implemented wallet, signing, and verification from scratch",
    ],
    tech: ["Rust", "P2P", "Cryptography", "UTXO"],
    color: "#8b5cf6",
  },
  {
    id: "aau",
    type: "education",
    title: "BSc Computer Science",
    organization: "Addis Ababa University",
    location: "Addis Ababa, Ethiopia",
    period: "2020 — 2024",
    current: false,
    description:
      "Graduated with a Bachelor of Science in Computer Science. Final year project was a full enterprise Factory Management System built with NestJS and Next.js.",
    highlights: [
      "Final year project: Enterprise Factory Management System",
      "Covered 11 user roles and 23 functional requirement groups",
      "Strong foundation in algorithms, data structures, and systems",
      "Active in software development outside of coursework",
    ],
    tech: ["NestJS", "Next.js", "Prisma", "PostgreSQL"],
    color: "#34d399",
  },
];

const TYPE_CONFIG = {
  work: { icon: Briefcase, label: "Work Experience" },
  education: { icon: GraduationCap, label: "Education" },
  project: { icon: Code2, label: "Independent Project" },
};

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" as const },
  transition: { duration: 0.5, ease: "easeOut" as const, delay },
});

function TimelineDot({ color, current }: { color: string; current: boolean }) {
  return (
    <div className="absolute left-[13px] top-8 z-10">
      {current && (
        <span
          className="absolute -inset-2 rounded-full animate-ping opacity-30"
          style={{ background: color }}
        />
      )}
      <div
        className="relative h-4 w-4 rounded-full flex items-center justify-center"
        style={{ border: `2px solid ${color}` }}
      >
        <div
          className="h-1.5 w-1.5 rounded-full"
          style={{ background: color }}
        />
      </div>
    </div>
  );
}

function TimelineCard({ item }: { item: TimelineItem }) {
  const [expanded, setExpanded] = useState(false);
  const needsExpand = item.description.length > 100;
  const TypeIcon = TYPE_CONFIG[item.type].icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="ml-[52px] mb-6 rounded-2xl p-6 transition-all duration-200 hover:scale-[1.005]"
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
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
        <div>
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-sans"
            style={{
              background: `${item.color}15`,
              color: item.color,
              border: `1px solid ${item.color}30`,
            }}
          >
            <TypeIcon className="h-3 w-3" />
            {TYPE_CONFIG[item.type].label}
          </span>
          <h3
            className="mt-2 font-display text-lg font-semibold text-slate-900 dark:text-white"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {item.title}
          </h3>
          <p className="font-sans text-sm text-slate-500 dark:text-slate-400">
            {item.organization} · {item.location}
          </p>
        </div>

        <span
          className="shrink-0 self-start inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-sans text-slate-500 dark:text-slate-400"
          style={{
            background: "var(--glass-bg)",
            backdropFilter: "blur(12px)",
            border: "1px solid var(--glass-border)",
          }}
        >
          {item.current && (
            <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
          )}
          {item.period}
        </span>
      </div>

      <div className="mt-3 font-sans text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
        <motion.div
          animate={{ height: expanded || !needsExpand ? "auto" : "3rem" }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="overflow-hidden"
        >
          {item.description}
        </motion.div>
        {needsExpand && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="mt-1 text-xs text-[#06b6d4] cursor-pointer hover:underline font-sans"
          >
            {expanded ? "Show less" : "Show more"}
          </button>
        )}
      </div>

      <div className="mt-3 space-y-1.5">
        {item.highlights.map((h, i) => (
          <div key={i} className="flex items-start gap-2">
            <ChevronRight
              className="h-3 w-3 mt-0.5 shrink-0"
              style={{ color: "rgba(6,182,212,0.6)" }}
            />
            <span className="font-sans text-sm text-slate-400">{h}</span>
          </div>
        ))}
      </div>

      {item.tech && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {item.tech.map((t) => (
            <span
              key={t}
              className="rounded-full px-2.5 py-1 text-xs font-sans text-slate-400 transition-colors duration-150 hover:text-[#06b6d4]"
              style={{
                background: "var(--glass-bg)",
                border: "1px solid var(--glass-border)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.borderColor = "rgba(6,182,212,0.3)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")
              }
            >
              {t}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 md:px-12 lg:px-24 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4 lg:sticky lg:top-24 self-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="flex items-center gap-3">
                <span className="font-sans text-xs font-semibold tracking-widest text-[#06b6d4]">
                  EXPERIENCE
                </span>
                <span className="h-px w-12 bg-[#06b6d4]" />
              </div>
              <h2
                className="mt-4 font-display text-4xl font-bold text-slate-900 dark:text-white"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Where I&apos;ve
                <br />
                Been Building
              </h2>
              <p className="mt-3 font-sans text-sm text-slate-400 leading-relaxed">
                A timeline of work, education, and things I built along the
                way.
              </p>

              <div
                className="mt-8 rounded-2xl p-5"
                style={{
                  background: "var(--glass-bg)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  border: "1px solid var(--glass-border)",
                  borderLeft: "2px solid #06b6d4",
                }}
              >
                {[
                  { label: "Currently", value: "Open to Remote", color: "#06b6d4" },
                  { label: "Based in", value: "Addis Ababa, ET", color: "#cbd5e1" },
                  { label: "Experience", value: "3+ Years", color: "#cbd5e1" },
                ].map((row, i) => (
                  <div
                    key={row.label}
                    className={`flex items-center justify-between py-2 ${
                      i < 2 ? "border-b border-white/5" : ""
                    }`}
                  >
                    <span className="font-sans text-xs text-slate-500">
                      {row.label}
                    </span>
                    <span
                      className="font-sans text-xs"
                      style={{ color: row.color }}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
                <a
                  href="/cv.pdf"
                  download
                  data-cursor-label="Download CV"
                  className="mt-4 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#06b6d4] transition-colors duration-150 font-sans"
                >
                  <Download className="h-4 w-4" />
                  Download CV
                </a>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  { icon: Briefcase, label: "Work", color: "#06b6d4" },
                  { icon: GraduationCap, label: "Education", color: "#34d399" },
                  { icon: Code2, label: "Project", color: "#8b5cf6" },
                ].map(({ icon: Icon, label, color }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-sans"
                    style={{
                      color,
                      background: `${color}15`,
                      border: `1px solid ${color}30`,
                    }}
                  >
                    <Icon className="h-3 w-3" />
                    {label}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-8 mt-12 lg:mt-0">
            <div className="relative">
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="absolute left-5 top-0 bottom-0 w-px origin-top"
                style={{
                  background:
                    "var(--separator-gradient)",
                }}
              />

              <div className="relative">
                {timelineItems.map((item, i) => (
                  <div key={item.id} className="relative">
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ duration: 0.3, delay: i * 0.15 }}
                    >
                      <TimelineDot
                        color={item.color}
                        current={item.current}
                      />
                    </motion.div>
                    <TimelineCard item={item} />
                  </div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="ml-[52px] rounded-2xl p-5 border-dashed"
                style={{
                  border: "1px dashed var(--border-dashed)",
                  background: "var(--subtle-bg)",
                }}
              >
                <div className="flex items-center gap-4">
                  <span className="h-3 w-3 rounded-full bg-[#06b6d4] animate-pulse shrink-0" />
                  <div className="flex-1">
                    <h3
                      className="font-display text-base font-semibold text-[#06b6d4]"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      Currently Building
                    </h3>
                    <p className="font-sans text-sm text-slate-400 mt-0.5">
                      Multi-tenant School Management System + Learning
                      Management System
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-600 shrink-0" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
