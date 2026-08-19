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
  CheckCircle2,
  Sparkles,
  Calendar,
  MapPin,
} from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Magnetic from "@/components/ui/Magnetic";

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
      "Led a cross-functional development team & PR reviews",
      "Shipped a multi-role platform serving thousands of active users",
      "Engineered backend API design, database modeling, and DevOps pipelines",
    ],
    tech: ["NestJS", "Next.js", "PostgreSQL", "Docker", "Prisma", "Redis"],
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
      "Built and deployed AlFerid — a Quran learning platform with Ethiopian payment rails",
      "Resolved complex LiteSpeed/Passenger routing conflicts & memory limits",
      "Managed full deployment pipeline on shared hosting and cloud VPS environments",
      "Delivered projects end-to-end with high test coverage and documentation",
    ],
    tech: ["Next.js", "Express", "NextAuth", "cPanel", "JWT", "MySQL"],
    color: "#8b5cf6",
  },
  {
    id: "nebula",
    type: "project",
    title: "Nebula Blockchain — Independent Protocol R&D",
    organization: "Personal Project",
    location: "Addis Ababa, Ethiopia",
    period: "2023",
    current: false,
    description:
      "Independently researched and built a proof-of-work blockchain from scratch in Rust to deeply understand how blockchain systems work at the protocol level.",
    highlights: [
      "Implemented custom proof-of-work consensus mechanism with target difficulty adjustment",
      "Built P2P node networking and gossip peer discovery protocol",
      "Designed UTXO-based transaction model and mempool validator",
      "Implemented wallet, ECDSA signing, and cryptographic verification",
    ],
    tech: ["Rust", "P2P Networking", "Cryptography", "UTXO", "SHA-256"],
    color: "#8b5cf6",
  },
  {
    id: "aau",
    type: "education",
    title: "BSc in Computer Science",
    organization: "Addis Ababa University",
    location: "Addis Ababa, Ethiopia",
    period: "2020 — 2024",
    current: false,
    description:
      "Graduated with a Bachelor of Science in Computer Science. Final year project was a full enterprise Factory Management System built with NestJS and Next.js.",
    highlights: [
      "Final year project: Enterprise Factory Management System with state machine workflow",
      "Covered 11 user roles and 23 functional requirement domains",
      "Rigorous academic foundation in algorithms, data structures, and distributed systems",
      "Active leader in software development and competitive programming",
    ],
    tech: ["NestJS", "Next.js", "Prisma", "PostgreSQL", "Algorithms"],
    color: "#34d399",
  },
];

const TYPE_CONFIG = {
  work: { icon: Briefcase, label: "Work Experience" },
  education: { icon: GraduationCap, label: "Education" },
  project: { icon: Code2, label: "Independent Research" },
};

function TimelineDot({ color, current }: { color: string; current: boolean }) {
  return (
    <div className="absolute left-[11px] top-7 z-20">
      {current && (
        <span
          className="absolute -inset-2.5 rounded-full animate-ping opacity-50 pointer-events-none"
          style={{ background: color }}
        />
      )}
      <div
        className="relative h-5 w-5 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-125"
        style={{
          border: `2px solid ${color}`,
          background: "#0a0f1e",
          boxShadow: `0 0 14px ${color}80`,
        }}
      >
        <div
          className="h-2 w-2 rounded-full"
          style={{ background: color }}
        />
      </div>
    </div>
  );
}

function TimelineCard({ item, index }: { item: TimelineItem; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const needsExpand = item.description.length > 100;
  const TypeIcon = TYPE_CONFIG[item.type].icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: 50, y: 20 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="ml-[56px] mb-8"
    >
      <SpotlightCard
        spotlightColor={`${item.color}25`}
        className="rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/65 dark:bg-slate-950/45 p-6 md:p-7 backdrop-blur-2xl transition-all duration-300 hover:border-cyan-500/40 shadow-xl dark:shadow-2xl"
      >
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div>
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-mono font-medium"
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
              className="mt-2.5 font-display text-xl font-bold text-slate-900 dark:text-white"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {item.title}
            </h3>
            <p className="font-sans text-sm text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-1.5 flex-wrap">
              <span className="text-slate-800 dark:text-slate-300 font-semibold">{item.organization}</span>
              <span className="text-slate-400 dark:text-slate-600">·</span>
              <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-xs">
                <MapPin className="h-3 w-3 text-cyan-500 dark:text-cyan-400" />
                {item.location}
              </span>
            </p>
          </div>

          <span
            className="shrink-0 self-start inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-mono text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-black/50 backdrop-blur-md"
          >
            {item.current && (
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            )}
            <Calendar className="h-3 w-3 text-slate-500 dark:text-slate-400" />
            {item.period}
          </span>
        </div>

        <div className="mt-3.5 font-sans text-sm text-slate-700 dark:text-slate-300/90 leading-relaxed">
          <motion.div
            animate={{ height: expanded || !needsExpand ? "auto" : "3.2rem" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="overflow-hidden"
          >
            {item.description}
          </motion.div>
          {needsExpand && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="mt-1 text-xs text-cyan-600 dark:text-cyan-400 cursor-pointer hover:underline font-mono font-medium"
            >
              {expanded ? "Show less" : "Show more"}
            </button>
          )}
        </div>

        <div className="mt-4 space-y-2 pt-3 border-t border-slate-100 dark:border-white/5">
          {item.highlights.map((h, i) => (
            <div key={i} className="flex items-start gap-2.5">
              <ChevronRight
                className="h-3.5 w-3.5 mt-0.5 shrink-0 text-cyan-500 dark:text-cyan-400"
              />
              <span className="font-sans text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{h}</span>
            </div>
          ))}
        </div>

        {item.tech && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {item.tech.map((t) => (
              <span
                key={t}
                className="rounded-full px-2.5 py-0.5 text-[11px] font-mono text-slate-600 dark:text-slate-400 border border-slate-200/80 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.02] transition-colors hover:text-cyan-600 dark:hover:text-cyan-400 hover:border-cyan-500/30"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </SpotlightCard>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 md:px-12 lg:px-24 bg-transparent relative overflow-hidden">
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
                <span className="font-sans text-xs font-semibold tracking-widest text-cyan-600 dark:text-cyan-400 uppercase">
                  CAREER & MILESTONES
                </span>
                <span className="h-px w-12 bg-cyan-500" />
              </div>
              <h2
                className="mt-4 font-display text-4xl font-bold text-slate-900 dark:text-white md:text-5xl"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Where I&apos;ve
                <br />
                Been Building
              </h2>
              <p className="mt-3 font-sans text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                A timeline of startup leadership, system engineering, and protocol research.
              </p>

              {/* Status summary widget */}
              <SpotlightCard
                spotlightColor="rgba(6, 182, 212, 0.2)"
                className="mt-8 rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/65 dark:bg-slate-950/45 p-6 backdrop-blur-2xl shadow-xl dark:shadow-2xl border-l-4 border-l-cyan-500"
              >
                {[
                  { label: "Status", value: "Available for Remote", color: "#06b6d4" },
                  { label: "Location", value: "Addis Ababa, ET", color: "#64748b" },
                  { label: "Focus", value: "Full-Stack & Blockchain", color: "#64748b" },
                ].map((row, i) => (
                  <div
                    key={row.label}
                    className={`flex items-center justify-between py-2 ${
                      i < 2 ? "border-b border-slate-100 dark:border-white/5" : ""
                    }`}
                  >
                    <span className="font-sans text-xs text-slate-500">
                      {row.label}
                    </span>
                    <span
                      className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-200"
                      style={row.label === "Status" ? { color: "#06b6d4" } : undefined}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}

                <Magnetic strength={0.25} className="w-full mt-4">
                  <a
                    href="/cv.pdf"
                    download
                    data-cursor-label="Download CV"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 py-2.5 text-xs font-mono font-semibold text-cyan-600 dark:text-cyan-400 transition-all duration-200"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download Full Resume</span>
                  </a>
                </Magnetic>
              </SpotlightCard>
            </motion.div>
          </div>

          <div className="lg:col-span-8 mt-12 lg:mt-0">
            <div className="relative">
              {/* Static Background Rail */}
              <div className="absolute left-[20px] top-0 bottom-0 w-[2px] bg-slate-200 dark:bg-white/10" />

              {/* Glowing vertical gradient timeline track */}
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="absolute left-[20px] top-0 bottom-0 w-[2px] origin-top bg-gradient-to-b from-cyan-400 via-violet-400 to-transparent shadow-[0_0_12px_rgba(6,182,212,0.6)]"
              />

              {/* Animated Traveling Laser Light Pulse */}
              <motion.div
                animate={{
                  top: ["0%", "92%"],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute left-[20px] w-[3px] h-20 -translate-x-1/2 bg-gradient-to-b from-transparent via-cyan-300 to-transparent rounded-full blur-[0.5px] pointer-events-none shadow-[0_0_12px_#06b6d4]"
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
                    <TimelineCard item={item} index={i} />
                  </div>
                ))}
              </div>

              {/* Bottom active status card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="ml-[56px]"
              >
                <SpotlightCard
                  spotlightColor="rgba(6, 182, 212, 0.2)"
                  className="rounded-3xl p-6 border border-dashed border-cyan-500/40 bg-cyan-50/70 dark:bg-cyan-950/15 backdrop-blur-md shadow-lg dark:shadow-xl"
                >
                  <div className="flex items-center gap-4">
                    <span className="h-3.5 w-3.5 rounded-full bg-cyan-500 dark:bg-cyan-400 animate-pulse shrink-0 shadow-[0_0_10px_#06b6d4]" />
                    <div className="flex-1">
                      <h3
                        className="font-display text-base font-bold text-cyan-600 dark:text-cyan-400"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        Currently Architecting
                      </h3>
                      <p className="font-sans text-xs text-slate-700 dark:text-slate-300 mt-0.5 leading-relaxed">
                        Multi-tenant School Management System (EduOS) + Zero-Knowledge Proofs in Rust
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                  </div>
                </SpotlightCard>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


