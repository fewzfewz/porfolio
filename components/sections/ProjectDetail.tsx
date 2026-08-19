"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ExternalLink,
  GitBranch,
  CheckCircle2,
  Quote,
  User,
  Calendar,
  Layers,
  Cpu,
  Server,
  Database,
  ArrowRight,
  ShieldCheck,
  Zap,
  Sparkles,
  Terminal,
  Activity,
  Award,
} from "lucide-react";
import Link from "next/link";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import type { Project } from "@/lib/data";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Magnetic from "@/components/ui/Magnetic";

const CATEGORY_STYLES: Record<
  string,
  { text: string; border: string; bg: string; spotlight: string; icon: React.ReactNode }
> = {
  blockchain: {
    text: "text-cyan-400",
    border: "border-cyan-500/30",
    bg: "bg-cyan-500/10",
    spotlight: "rgba(6, 182, 212, 0.22)",
    icon: <Cpu className="h-4 w-4 text-cyan-400" />,
  },
  fullstack: {
    text: "text-violet-400",
    border: "border-violet-500/30",
    bg: "bg-violet-500/10",
    spotlight: "rgba(139, 92, 246, 0.22)",
    icon: <Layers className="h-4 w-4 text-violet-400" />,
  },
  systems: {
    text: "text-emerald-400",
    border: "border-emerald-500/30",
    bg: "bg-emerald-500/10",
    spotlight: "rgba(52, 211, 153, 0.22)",
    icon: <Server className="h-4 w-4 text-emerald-400" />,
  },
  saas: {
    text: "text-blue-400",
    border: "border-blue-500/30",
    bg: "bg-blue-500/10",
    spotlight: "rgba(59, 130, 246, 0.22)",
    icon: <Database className="h-4 w-4 text-blue-400" />,
  },
};

const STATUS_CONFIG: Record<string, { dot: string; label: string }> = {
  live: { dot: "bg-emerald-400", label: "Production Live" },
  "in-progress": { dot: "bg-cyan-400", label: "Active Research" },
  completed: { dot: "bg-indigo-400", label: "Completed & Deployed" },
};

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut" as const, delay },
});

function ProjectHeroMockup({ project }: { project: Project }) {
  if (project.image) {
    return (
      <div className="relative w-full aspect-video rounded-3xl overflow-hidden border border-white/10 dark:border-white/10 shadow-2xl bg-slate-950">
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          className="object-cover object-top"
          sizes="(max-width: 1200px) 100vw, 1100px"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-transparent to-transparent opacity-80" />
      </div>
    );
  }

  if (project.id === "alferid") {
    return (
      <div className="relative w-full min-h-[380px] md:min-h-[440px] rounded-3xl overflow-hidden border border-emerald-500/30 bg-gradient-to-br from-emerald-950/60 via-slate-950 to-indigo-950/50 p-6 md:p-8 flex flex-col justify-between shadow-2xl">
        <div className="flex items-center justify-between border-b border-emerald-500/20 pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-3 w-3 rounded-full bg-emerald-400 animate-ping" />
            <span className="font-mono text-sm text-emerald-300 font-semibold tracking-wide">
              AlFerid Hifz & School Operations Engine
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-mono text-emerald-400 border border-emerald-500/30">
              Express + Next.js 16
            </span>
            <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-mono text-indigo-300 border border-indigo-500/30">
              Trilingual (EN/AR/AM)
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
          <div className="rounded-2xl border border-white/10 bg-black/40 p-4 backdrop-blur-md">
            <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5 mb-1.5">
              <Zap className="h-3.5 w-3.5 text-emerald-400" /> Daily Sabaq Tracker
            </div>
            <div className="text-sm font-semibold text-white">Surah Al-Baqarah (Juz 1-2)</div>
            <div className="text-xs text-emerald-400 mt-1">Automatic parent Telegram sync</div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/40 p-4 backdrop-blur-md">
            <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5 mb-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" /> Access Control (RBAC)
            </div>
            <div className="text-sm font-semibold text-white">7 Roles · 40+ Permissions</div>
            <div className="text-xs text-cyan-400 mt-1">Granular JWT token middleware</div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/40 p-4 backdrop-blur-md">
            <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5 mb-1.5">
              <Activity className="h-3.5 w-3.5 text-indigo-400" /> Payment Rails
            </div>
            <div className="text-sm font-semibold text-white">Chapa & Telebirr</div>
            <div className="text-xs text-indigo-300 mt-1">Tuition ledgers & webhook verify</div>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-3 border-t border-white/10">
          <span>Active Deployment: Surur Quran Center</span>
          <span className="text-emerald-400">15+ Backend Domain Modules</span>
        </div>
      </div>
    );
  }

  if (project.id === "eduos") {
    return (
      <div className="relative w-full min-h-[380px] md:min-h-[440px] rounded-3xl overflow-hidden border border-blue-500/30 bg-gradient-to-br from-blue-950/60 via-slate-950 to-violet-950/50 p-6 md:p-8 flex flex-col justify-between shadow-2xl">
        <div className="flex items-center justify-between border-b border-blue-500/20 pb-4">
          <div className="flex items-center gap-3">
            <Database className="h-4 w-4 text-blue-400" />
            <span className="font-mono text-sm text-blue-300 font-semibold tracking-wide">
              EduOS Multi-Tenant Architecture (.NET 10 + PostgreSQL RLS)
            </span>
          </div>
          <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-mono text-blue-300 border border-blue-500/30">
            51 Domain Entities
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
          <div className="rounded-2xl border border-white/10 bg-black/40 p-4 backdrop-blur-md">
            <div className="text-xs font-mono text-slate-400 mb-1">Tenant Isolation</div>
            <div className="text-sm font-semibold text-white">Per-School DB + Connection Cache</div>
            <div className="text-xs text-blue-400 mt-1">Redis TTL & RLS Interceptors</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/40 p-4 backdrop-blur-md">
            <div className="text-xs font-mono text-slate-400 mb-1">Grading Engine</div>
            <div className="text-sm font-semibold text-white">GPA & Weightage Calculator</div>
            <div className="text-xs text-emerald-400 mt-1">Publish Lock & Section Guards</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/40 p-4 backdrop-blur-md">
            <div className="text-xs font-mono text-slate-400 mb-1">Cross-Platform Apps</div>
            <div className="text-sm font-semibold text-white">Next.js 16 + React Native</div>
            <div className="text-xs text-violet-400 mt-1">Shared contract across web & mobile</div>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-3 border-t border-white/10">
          <span>Dynamic Subdomains: [schoolCode].eduos.app</span>
          <span className="text-blue-400">Clean Architecture 4-Layer</span>
        </div>
      </div>
    );
  }

  if (project.id === "allcan") {
    return (
      <div className="relative w-full min-h-[380px] md:min-h-[440px] rounded-3xl overflow-hidden border border-violet-500/30 bg-gradient-to-br from-violet-950/60 via-slate-950 to-pink-950/50 p-6 md:p-8 flex flex-col justify-between shadow-2xl">
        <div className="flex items-center justify-between border-b border-violet-500/20 pb-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-4 w-4 text-violet-400" />
            <span className="font-mono text-sm text-violet-300 font-semibold tracking-wide">
              AllCan Platform Core Monorepo (NestJS + Prisma)
            </span>
          </div>
          <span className="rounded-full bg-violet-500/10 px-3 py-1 text-xs font-mono text-violet-300 border border-violet-500/30">
            Startup Architecture
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
          <div className="rounded-2xl border border-white/10 bg-black/40 p-4 backdrop-blur-md">
            <div className="text-xs font-mono text-slate-400 mb-1">System Reliability</div>
            <div className="text-sm font-semibold text-white">100% Zero Security Incidents</div>
            <div className="text-xs text-emerald-400 mt-1">Rigorous auth guards & schema tests</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/40 p-4 backdrop-blur-md">
            <div className="text-xs font-mono text-slate-400 mb-1">Data Model</div>
            <div className="text-sm font-semibold text-white">PostgreSQL + Prisma ORM</div>
            <div className="text-xs text-cyan-400 mt-1">Automatic type-safe migrations</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/40 p-4 backdrop-blur-md">
            <div className="text-xs font-mono text-slate-400 mb-1">Containerization</div>
            <div className="text-sm font-semibold text-white">Docker Compose Pipeline</div>
            <div className="text-xs text-violet-300 mt-1">Zero works-on-my-machine friction</div>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-3 border-t border-white/10">
          <span>Role: Technical Co-Founder & Lead</span>
          <span className="text-violet-400">Full Lifecycle from Zero to Production</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full aspect-video rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br ${project.gradient} p-8 flex items-center justify-center`}>
      <h3 className="font-display text-3xl font-bold text-white tracking-wide">
        {project.title}
      </h3>
    </div>
  );
}

export default function ProjectDetail({
  project,
  related,
}: {
  project: Project;
  related: Project[];
}) {
  const router = useRouter();
  const { scrollTo } = useSmoothScroll();
  const catStyle = CATEGORY_STYLES[project.category];
  const statusConf = STATUS_CONFIG[project.status];

  return (
    <main className="min-h-screen bg-background relative overflow-hidden pb-24">
      {/* Background ambient lighting */}
      <div
        className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 z-0 h-[600px] w-[800px] rounded-full blur-[160px] opacity-20 dark:opacity-25"
        style={{ background: `radial-gradient(circle, ${catStyle.spotlight} 0%, transparent 70%)` }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Navigation Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="pt-28 pb-8 flex items-center justify-between gap-4 flex-wrap"
        >
          <button
            onClick={() => router.push("/#projects")}
            className="group inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Back to All Projects</span>
          </button>

          <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
            <Link href="/" className="hover:text-slate-300 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/#projects" className="hover:text-slate-300 transition-colors">Projects</Link>
            <span>/</span>
            <span className="text-cyan-400 font-semibold">{project.id}</span>
          </div>
        </motion.div>

        {/* Project Hero Header */}
        <motion.div {...fadeUp(0.1)} className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-mono font-medium border ${catStyle.bg} ${catStyle.text} ${catStyle.border} backdrop-blur-md`}
              >
                {catStyle.icon}
                {project.category === "fullstack"
                  ? "Full-Stack System"
                  : project.category === "saas"
                    ? "Multi-Tenant SaaS"
                    : project.category === "blockchain"
                      ? "Blockchain Protocol"
                      : "Enterprise System"}
              </span>

              <span
                className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-mono text-slate-300 border border-white/10 bg-black/40 backdrop-blur-md"
              >
                <span className={`h-2 w-2 rounded-full ${statusConf.dot} animate-pulse`} />
                {statusConf.label}
              </span>

              {project.year && (
                <span className="text-xs font-mono text-slate-400 ml-1">
                  {project.year}
                </span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              {project.githubUrl ? (
                <Magnetic strength={0.25}>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-mono text-slate-300 hover:text-cyan-400 hover:border-cyan-400/60 transition-all duration-200 backdrop-blur-md"
                  >
                    <GitBranch className="h-4 w-4" />
                    <span>View Repository</span>
                  </a>
                </Magnetic>
              ) : (
                <span className="text-xs font-mono text-slate-500 border border-white/10 px-3 py-1.5 rounded-full bg-white/[0.02]">
                  Private Client Repository
                </span>
              )}

              {project.liveUrl && (
                <Magnetic strength={0.25}>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-cyan-300 px-5 py-2.5 text-xs font-mono font-semibold text-[#0a0f1e] shadow-lg shadow-cyan-400/25 hover:brightness-110 transition-all duration-200"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Deployment</span>
                  </a>
                </Magnetic>
              )}
            </div>
          </div>

          <h1
            className="font-display text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {project.title}
          </h1>

          <p className="text-lg md:text-xl font-sans text-slate-400 leading-relaxed max-w-4xl">
            {project.tagline}
          </p>

          {/* Quick Meta chips */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <span className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-mono text-slate-300 border border-white/10 bg-white/5 backdrop-blur-md">
              <User className="h-3.5 w-3.5 text-cyan-400" />
              <span>{project.role}</span>
            </span>
          </div>
        </motion.div>

        {/* Visual Mockup / Screenshot Showcase */}
        <motion.div {...fadeUp(0.2)} className="my-10">
          <ProjectHeroMockup project={project} />
        </motion.div>

        {/* 2-Column Content Grid */}
        <div className="grid lg:grid-cols-12 gap-12 mt-12">
          {/* Main Case Study Column (Span 8) */}
          <div className="lg:col-span-8 space-y-12">
            {/* The Problem */}
            <motion.div
              initial={{ opacity: 0, y: 40, x: -20 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightCard
                spotlightColor={catStyle.spotlight}
                className="rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/65 dark:bg-slate-950/45 p-8 backdrop-blur-2xl shadow-xl dark:shadow-2xl"
              >
                <div className="flex items-center gap-2 text-xs font-mono font-semibold tracking-widest text-cyan-600 dark:text-cyan-400 uppercase mb-3">
                  <Sparkles className="h-4 w-4" /> The Challenge & Context
                </div>
                <p className="font-sans text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  {project.problem}
                </p>
              </SpotlightCard>
            </motion.div>

            {/* The Approach */}
            <motion.div
              initial={{ opacity: 0, y: 40, x: 20 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightCard
                spotlightColor={catStyle.spotlight}
                className="rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/65 dark:bg-slate-950/45 p-8 backdrop-blur-2xl shadow-xl dark:shadow-2xl"
              >
                <div className="flex items-center gap-2 text-xs font-mono font-semibold tracking-widest text-violet-600 dark:text-violet-400 uppercase mb-3">
                  <Layers className="h-4 w-4" /> Architecture & Engineering Approach
                </div>
                <p className="font-sans text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  {project.approach}
                </p>
              </SpotlightCard>
            </motion.div>

            {/* Technical Breakdown Modules */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="font-mono text-xs font-semibold tracking-widest text-cyan-600 dark:text-cyan-400 uppercase">
                  DEEP DIVE: SYSTEM BREAKDOWN
                </span>
                <span className="h-px flex-1 bg-gradient-to-r from-cyan-500/40 to-transparent" />
              </div>

              <div className="space-y-5">
                {project.sections.map((sec, i) => (
                  <motion.div
                    key={sec.title}
                    initial={{ opacity: 0, y: 25, x: i % 2 === 0 ? -20 : 20 }}
                    whileInView={{ opacity: 1, y: 0, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
                  >
                    <SpotlightCard
                      spotlightColor="rgba(6, 182, 212, 0.15)"
                      className="rounded-2xl border border-slate-200/60 dark:border-white/10 bg-slate-50/90 dark:bg-slate-950/60 p-6 backdrop-blur-xl shadow-md dark:shadow-none"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 font-mono text-xs font-bold">
                          0{i + 1}
                        </span>
                        <h3
                          className="font-display text-lg font-bold text-slate-900 dark:text-white"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {sec.title}
                        </h3>
                      </div>
                      <p className="font-sans text-sm text-slate-700 dark:text-slate-300 leading-relaxed pl-10">
                        {sec.content}
                      </p>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Results & Key Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightCard
                spotlightColor="rgba(52, 211, 153, 0.2)"
                className="rounded-3xl border border-emerald-500/30 bg-emerald-50/70 dark:bg-emerald-950/10 p-8 backdrop-blur-xl shadow-lg dark:shadow-xl"
              >
                <div className="flex items-center gap-2 text-xs font-mono font-semibold tracking-widest text-emerald-600 dark:text-emerald-400 uppercase mb-5">
                  <Award className="h-4 w-4" /> Production Outcomes & Deliverables
                </div>

                <div className="space-y-3">
                  {project.results.map((res, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span className="font-sans text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                        {res}
                      </span>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>

            {/* Challenges & Edge Cases */}
            <motion.div
              initial={{ opacity: 0, y: 40, x: -20 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightCard
                spotlightColor="rgba(249, 115, 22, 0.18)"
                className="rounded-3xl border border-orange-500/25 bg-orange-50/70 dark:bg-orange-950/10 p-8 backdrop-blur-xl shadow-lg dark:shadow-xl"
              >
                <div className="flex items-center gap-2 text-xs font-mono font-semibold tracking-widest text-orange-600 dark:text-orange-400 uppercase mb-4">
                  <Activity className="h-4 w-4" /> Complex Challenges Overcome
                </div>
                <div className="space-y-3">
                  {project.challenges.map((c, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm font-sans text-slate-700 dark:text-slate-300">
                      <span className="text-orange-500 dark:text-orange-400 font-mono font-bold mt-0.5">→</span>
                      <span className="leading-relaxed">{c}</span>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>

            {/* Key Learnings Quote */}
            <motion.div
              initial={{ opacity: 0, y: 40, x: 20 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightCard
                spotlightColor={catStyle.spotlight}
                className="rounded-3xl border border-cyan-500/30 bg-cyan-50/70 dark:bg-cyan-950/15 p-8 backdrop-blur-xl shadow-lg dark:shadow-xl"
              >
                <Quote className="h-6 w-6 text-cyan-600 dark:text-cyan-400 mb-3" />
                <p className="font-sans text-base italic text-slate-800 dark:text-slate-200 leading-relaxed">
                  &ldquo;{project.learnings}&rdquo;
                </p>
                <div className="mt-4 font-mono text-xs text-cyan-600 dark:text-cyan-400 font-semibold">
                  — Architectural Takeaway & Engineering Reflection
                </div>
              </SpotlightCard>
            </motion.div>
          </div>

          {/* Sticky Sidebar Column (Span 4) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="lg:sticky lg:top-24 space-y-6">
              {/* Tech Stack Breakdown Widget */}
              <SpotlightCard
                spotlightColor={catStyle.spotlight}
                className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/90 dark:bg-slate-950/70 p-6 backdrop-blur-xl shadow-lg"
              >
                <div className="flex items-center gap-2 border-b border-slate-200 dark:border-white/10 pb-3 mb-4">
                  <Terminal className="h-4 w-4 text-cyan-500 dark:text-cyan-400" />
                  <h3
                    className="font-display text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Tech Rationale
                  </h3>
                </div>

                <div className="space-y-4">
                  {project.techDetails.map((td, i) => (
                    <div key={td.name} className={i > 0 ? "pt-3 border-t border-slate-100 dark:border-white/5" : ""}>
                      <div className="font-mono text-xs font-semibold text-cyan-600 dark:text-cyan-300">
                        {td.name}
                      </div>
                      <div className="font-sans text-xs text-slate-600 dark:text-slate-400 leading-relaxed mt-1">
                        {td.reason}
                      </div>
                    </div>
                  ))}
                </div>
              </SpotlightCard>

              {/* Quick Facts */}
              <SpotlightCard
                spotlightColor="rgba(139, 92, 246, 0.2)"
                className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/90 dark:bg-slate-950/70 p-6 backdrop-blur-xl shadow-lg"
              >
                <h3
                  className="font-display text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider border-b border-slate-200 dark:border-white/10 pb-3 mb-4"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Quick Specs
                </h3>

                <div className="space-y-3 text-xs font-mono">
                  <div className="flex justify-between py-1 border-b border-slate-100 dark:border-white/5">
                    <span className="text-slate-500">Status</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{statusConf.label}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100 dark:border-white/5">
                    <span className="text-slate-500">Timeline</span>
                    <span className="text-slate-700 dark:text-slate-300 font-medium">{project.year}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100 dark:border-white/5">
                    <span className="text-slate-500">Domain</span>
                    <span className="text-cyan-600 dark:text-cyan-400 uppercase font-semibold">{project.category}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-500">Role</span>
                    <span className="text-slate-700 dark:text-slate-300 truncate max-w-[170px] font-medium">{project.role.split("—")[0]}</span>
                  </div>
                </div>
              </SpotlightCard>

              {/* Get in touch card */}
              <SpotlightCard
                spotlightColor="rgba(6, 182, 212, 0.25)"
                className="rounded-2xl border border-cyan-500/30 bg-cyan-50/70 dark:bg-cyan-950/20 p-6 backdrop-blur-xl shadow-lg text-center"
              >
                <h4
                  className="font-display text-base font-bold text-slate-900 dark:text-white mb-1"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Building something similar?
                </h4>
                <p className="font-sans text-xs text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
                  Let&apos;s discuss system architecture, API scaling, or blockchain protocols.
                </p>
                <Magnetic strength={0.3} className="w-full">
                  <button
                    onClick={() => scrollTo("contact")}
                    className="w-full rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-300 py-2.5 text-xs font-mono font-semibold text-[#0a0f1e] shadow-md shadow-cyan-400/25 hover:brightness-110 cursor-pointer"
                  >
                    Start a Conversation
                  </button>
                </Magnetic>
              </SpotlightCard>
            </div>
          </div>
        </div>

        {/* Related Projects Section */}
        {related.length > 0 && (
          <div className="mt-20 pt-12 border-t border-white/10">
            <div className="flex items-center gap-3 mb-8">
              <span className="font-mono text-xs font-semibold tracking-widest text-cyan-400 uppercase">
                RELATED SYSTEMS & CODEBASES
              </span>
              <span className="h-px flex-1 bg-white/10" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((r) => (
                <motion.div
                  key={r.id}
                  whileHover={{ y: -4 }}
                  className="group cursor-pointer"
                  onClick={() => router.push(`/projects/${r.id}`)}
                >
                  <SpotlightCard
                    spotlightColor="rgba(6, 182, 212, 0.2)"
                    className="h-full rounded-2xl border border-white/10 bg-slate-900/50 dark:bg-slate-950/70 p-6 backdrop-blur-xl transition-all duration-300 group-hover:border-cyan-500/40"
                  >
                    <div className="flex items-center justify-between text-xs font-mono text-cyan-400 mb-2">
                      <span className="uppercase">{r.category}</span>
                      <span>{r.year}</span>
                    </div>
                    <h3
                      className="font-display text-lg font-bold text-white group-hover:text-cyan-400 transition-colors"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {r.title}
                    </h3>
                    <p className="mt-2 font-sans text-xs text-slate-400 leading-relaxed line-clamp-2">
                      {r.description}
                    </p>
                    <div className="mt-4 flex items-center gap-1.5 text-xs font-mono text-cyan-400">
                      <span>View Deep Dive</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

