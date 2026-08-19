"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  ExternalLink,
  GitBranch,
  Layers,
  Database,
  Shield,
  Cpu,
  Server,
  Code2,
  Sparkles,
  Zap,
  Activity,
  CheckCircle2,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { projects, type Project } from "@/lib/data";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Magnetic from "@/components/ui/Magnetic";

const TABS = [
  { label: "All Systems", value: "all" },
  { label: "Blockchain & Rust", value: "blockchain" },
  { label: "Full-Stack", value: "fullstack" },
  { label: "SaaS & Multi-Tenant", value: "saas" },
  { label: "Enterprise Systems", value: "systems" },
] as const;

const CATEGORY_STYLES: Record<
  string,
  { text: string; border: string; bg: string; spotlight: string; icon: React.ReactNode; label: string }
> = {
  blockchain: {
    text: "text-cyan-400",
    border: "border-cyan-500/30",
    bg: "bg-cyan-500/10",
    spotlight: "rgba(6, 182, 212, 0.25)",
    icon: <Cpu className="h-3.5 w-3.5 text-cyan-400" />,
    label: "Blockchain Protocol",
  },
  fullstack: {
    text: "text-violet-400",
    border: "border-violet-500/30",
    bg: "bg-violet-500/10",
    spotlight: "rgba(139, 92, 246, 0.25)",
    icon: <Layers className="h-3.5 w-3.5 text-violet-400" />,
    label: "Full-Stack Architecture",
  },
  systems: {
    text: "text-emerald-400",
    border: "border-emerald-500/30",
    bg: "bg-emerald-500/10",
    spotlight: "rgba(52, 211, 153, 0.25)",
    icon: <Server className="h-3.5 w-3.5 text-emerald-400" />,
    label: "Enterprise System",
  },
  saas: {
    text: "text-blue-400",
    border: "border-blue-500/30",
    bg: "bg-blue-500/10",
    spotlight: "rgba(59, 130, 246, 0.25)",
    icon: <Database className="h-3.5 w-3.5 text-blue-400" />,
    label: "Multi-Tenant SaaS",
  },
};

function ProjectVisualPreview({ project }: { project: Project }) {
  if (project.image) {
    return (
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 66vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-[#0a0f1e]/75 to-transparent" />
        <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20`} />
      </div>
    );
  }

  if (project.id === "alferid") {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/50 via-slate-950/70 to-[#0a0f1e] p-6 flex flex-col justify-start overflow-hidden">
        <div className="rounded-2xl border border-emerald-500/30 bg-black/50 p-4 font-mono text-xs backdrop-blur-md transition-all duration-300 group-hover:border-emerald-400/50 shadow-lg">
          <div className="flex items-center justify-between text-emerald-400 border-b border-emerald-500/20 pb-2.5 mb-2.5">
            <span className="flex items-center gap-1.5 font-semibold">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              AlFerid Hifz Engine
            </span>
            <span className="text-[10px] text-slate-400 bg-white/5 px-2 py-0.5 rounded-full">7 Roles · Trilingual</span>
          </div>
          <div className="text-slate-300 space-y-1.5 text-[11px]">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Sabaq Tracker:</span>
              <span className="text-cyan-300 font-semibold">Surah Al-Baqarah (1-141)</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Parent Sync:</span>
              <span className="text-emerald-400">Telegram Webhook Active</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Payment:</span>
              <span className="text-indigo-300">Chapa & Telebirr Verified</span>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-[#0a0f1e]/60 to-transparent pointer-events-none" />
      </div>
    );
  }

  if (project.id === "eduos") {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/50 via-slate-950/70 to-[#0a0f1e] p-6 flex flex-col justify-start overflow-hidden">
        <div className="rounded-2xl border border-blue-500/30 bg-black/50 p-4 font-mono text-xs backdrop-blur-md transition-all duration-300 group-hover:border-blue-400/50 shadow-lg">
          <div className="flex items-center justify-between text-blue-400 border-b border-blue-500/20 pb-2.5 mb-2.5">
            <span className="flex items-center gap-1.5 font-semibold">
              <Database className="h-3.5 w-3.5 text-blue-400" />
              .NET 10 Multi-Tenant Engine
            </span>
            <span className="text-[10px] text-emerald-400 bg-white/5 px-2 py-0.5 rounded-full">51 Entities</span>
          </div>
          <div className="text-slate-300 space-y-1.5 text-[11px]">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Dynamic Host:</span>
              <span className="text-cyan-300">[school].eduos.app</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Isolation:</span>
              <span className="text-violet-300">PostgreSQL RLS & Pooling</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Grading:</span>
              <span className="text-emerald-400">Weighted GPA Calculator</span>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-[#0a0f1e]/60 to-transparent pointer-events-none" />
      </div>
    );
  }

  if (project.id === "allcan") {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-violet-950/50 via-slate-950/70 to-[#0a0f1e] p-6 flex flex-col justify-start overflow-hidden">
        <div className="rounded-2xl border border-violet-500/30 bg-black/50 p-4 font-mono text-xs backdrop-blur-md transition-all duration-300 group-hover:border-violet-400/50 shadow-lg">
          <div className="flex items-center justify-between text-violet-400 border-b border-violet-500/20 pb-2.5 mb-2.5">
            <span className="flex items-center gap-1.5 font-semibold">
              <Shield className="h-3.5 w-3.5 text-violet-400" />
              AllCan Platform Core
            </span>
            <span className="text-[10px] text-cyan-400 bg-white/5 px-2 py-0.5 rounded-full">NestJS + Prisma</span>
          </div>
          <div className="text-slate-300 space-y-1.5 text-[11px]">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Monorepo:</span>
              <span className="text-violet-300">Dockerized Microservices</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Auth Engine:</span>
              <span className="text-emerald-400">JWT Cookie Middleware</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Security:</span>
              <span className="text-cyan-300">Zero Incident Track Record</span>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-[#0a0f1e]/60 to-transparent pointer-events-none" />
      </div>
    );
  }

  return (
    <>
      <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`} />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-[#0a0f1e]/70 to-transparent" />
    </>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false);
  const router = useRouter();
  const catStyle = CATEGORY_STYLES[project.category];

  const sizeClass =
    project.size === "large"
      ? "lg:col-span-2 min-h-[360px] md:min-h-[400px]"
      : project.size === "medium"
        ? "min-h-[340px] md:min-h-[380px]"
        : "min-h-[320px] md:min-h-[360px]";

  const xOffset = index % 3 === 0 ? -35 : index % 3 === 2 ? 35 : 0;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40, x: xOffset }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`${sizeClass} group cursor-pointer`}
      onClick={() => router.push(`/projects/${project.id}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -6, scale: 1.01 }}
    >
      <SpotlightCard
        spotlightColor={catStyle.spotlight}
        className="h-full rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/65 dark:bg-slate-950/45 backdrop-blur-2xl shadow-xl dark:shadow-2xl transition-all duration-300 group-hover:border-cyan-500/40"
      >
        {/* Background / Mockup Visual Preview */}
        <ProjectVisualPreview project={project} />

        {/* Top Badges Header */}
        <div className="relative z-10 p-6 flex items-start justify-between gap-3">
          <div
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-mono font-medium border ${catStyle.bg} ${catStyle.text} ${catStyle.border} backdrop-blur-md shadow-sm`}
          >
            {catStyle.icon}
            {catStyle.label}
          </div>

          <div className="flex flex-wrap gap-1.5 justify-end">
            {project.tech.slice(0, 3).map((t) => (
              <span
                key={t}
                className="rounded-full px-2.5 py-0.5 text-[11px] font-mono text-slate-300 border border-white/10 bg-black/40 backdrop-blur-md"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Hover Action Center Floating Pill */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
            >
              <div className="flex items-center gap-2 rounded-full bg-cyan-400 text-[#0a0f1e] px-5 py-2.5 shadow-2xl shadow-cyan-400/50 font-mono text-xs font-bold">
                <span>Explore Deep Dive</span>
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Content Container */}
        <div className="absolute bottom-0 left-0 right-0 z-10 p-6 bg-gradient-to-t from-[#0a0f1e] via-[#0a0f1e]/90 to-transparent">
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 font-medium mb-1.5">
            <span>{project.year}</span>
            <span>·</span>
            <span>{project.role.split("—")[0]}</span>
          </div>

          <h3
            className="font-display text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {project.title}
          </h3>

          <p className="mt-1.5 font-sans text-sm text-slate-300/85 leading-relaxed line-clamp-2">
            {project.description}
          </p>

          <div className="mt-4 flex items-center justify-between pt-3 border-t border-white/10">
            <span className="font-mono text-xs text-slate-400 flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              {project.status === "live" ? "Production Live" : project.status === "in-progress" ? "Active Protocol R&D" : "Deployed"}
            </span>

            <div className="flex items-center gap-2.5">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-cyan-400 transition-colors p-1.5 rounded-full hover:bg-white/10"
                  onClick={(e) => e.stopPropagation()}
                  aria-label="View source on GitHub"
                >
                  <GitBranch className="h-4 w-4" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-cyan-400 transition-colors p-1.5 rounded-full hover:bg-white/10"
                  onClick={(e) => e.stopPropagation()}
                  aria-label="View Live Deployment"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const filtered = projects
    .filter((p) => activeTab === "all" || p.category === activeTab)
    .sort((a, b) => (a.featured === b.featured ? 0 : a.featured ? -1 : 1));

  return (
    <section id="projects" className="py-24 px-6 md:px-12 lg:px-24 bg-transparent relative overflow-hidden">
      {/* Background ambient lighting */}
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 z-0 h-[700px] w-[800px] rounded-full blur-[160px] opacity-15 dark:opacity-20"
        style={{ background: "radial-gradient(circle, rgba(6,182,212,0.4) 0%, rgba(139,92,246,0.3) 100%)" }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3">
            <span className="font-sans text-xs font-semibold tracking-widest text-cyan-400 uppercase">
              SELECTED WORK & ARCHITECTURE
            </span>
            <span className="h-px w-12 bg-cyan-400" />
          </div>
          <h2
            className="mt-4 font-display text-4xl font-bold text-slate-900 dark:text-white md:text-5xl"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Featured Engineering Projects
          </h2>
          <p className="mt-2 font-sans text-base text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed">
            Production platforms, multi-tenant architectures, and blockchain systems built from zero to scale.
          </p>
        </motion.div>

        {/* Category Tabs with Tab Counters */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mt-10 flex flex-wrap gap-2 p-1.5 rounded-2xl md:rounded-full w-fit backdrop-blur-md border border-slate-200 dark:border-white/10 bg-slate-100/90 dark:bg-black/30 shadow-sm"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.value;
            const count = tab.value === "all" ? projects.length : projects.filter((p) => p.category === tab.value).length;

            return (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={`relative rounded-full px-4 py-2 text-xs md:text-sm font-sans cursor-pointer transition-colors duration-200 z-10 flex items-center gap-1.5 ${
                  isActive
                    ? "text-[#0a0f1e] font-bold"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeProjectTabIndicator"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-cyan-300 shadow-md shadow-cyan-400/20 -z-10"
                    transition={{ type: "spring", stiffness: 450, damping: 30 }}
                  />
                )}
                <span>{tab.label}</span>
                <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${isActive ? "bg-black/20 text-[#0a0f1e]" : "bg-slate-200 dark:bg-white/5 text-slate-600 dark:text-slate-400"}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* GitHub Repository CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 flex justify-center"
        >
          <Magnetic strength={0.25}>
            <a
              href="https://github.com/fewzfewz"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 border border-slate-200 dark:border-white/15 bg-white/80 dark:bg-white/5 hover:border-cyan-500/50 hover:bg-cyan-50 dark:hover:bg-cyan-500/10 font-mono text-xs text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-200 backdrop-blur-md shadow-sm"
            >
              <Code2 className="h-4 w-4 text-cyan-500 dark:text-cyan-400 transition-transform group-hover:scale-110" />
              <span>Explore all open-source repositories on GitHub</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Magnetic>
        </motion.div>
      </div>
    </section>
  );
}


