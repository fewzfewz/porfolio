"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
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
} from "lucide-react";
import { projects, type Project } from "@/lib/data";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Magnetic from "@/components/ui/Magnetic";
import ProjectShowcase from "@/components/ui/ProjectShowcase";

const TABS = [
  { label: "All", value: "all" },
  { label: "Blockchain", value: "blockchain" },
  { label: "Web apps", value: "fullstack" },
  { label: "Education", value: "saas" },
  { label: "Operations", value: "systems" },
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
    label: "Blockchain",
  },
  fullstack: {
    text: "text-violet-400",
    border: "border-violet-500/30",
    bg: "bg-violet-500/10",
    spotlight: "rgba(139, 92, 246, 0.25)",
    icon: <Layers className="h-3.5 w-3.5 text-violet-400" />,
    label: "Web application",
  },
  systems: {
    text: "text-emerald-400",
    border: "border-emerald-500/30",
    bg: "bg-emerald-500/10",
    spotlight: "rgba(52, 211, 153, 0.25)",
    icon: <Server className="h-3.5 w-3.5 text-emerald-400" />,
    label: "Operations software",
  },
  saas: {
    text: "text-blue-400",
    border: "border-blue-500/30",
    bg: "bg-blue-500/10",
    spotlight: "rgba(59, 130, 246, 0.25)",
    icon: <Database className="h-3.5 w-3.5 text-blue-400" />,
    label: "Education platform",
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
      </div>
    );
  }
  if (project.id === "eduos" || project.id === "nebula") {
    return <div className="absolute inset-0 overflow-hidden"><ProjectShowcase project={project.id} compact /></div>;
  }

  if (project.id === "alferid") {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-slate-950 to-[#0a0f1e] p-6 flex flex-col justify-between overflow-hidden">
        <div className="relative z-10 rounded-2xl border border-emerald-500/30 bg-black/50 p-4 font-mono text-xs backdrop-blur-md transition-all duration-300 group-hover:border-emerald-400/50 shadow-lg">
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
        <div className="relative z-10 text-white">
          <div className="text-[10px] font-mono uppercase tracking-[.2em] text-emerald-300">Quran center operations</div>
          <div className="mt-1 font-['Fraunces'] text-3xl leading-tight">From each lesson<br />to every family.</div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-[#0a0f1e]/60 to-transparent pointer-events-none" />
      </div>
    );
  }

  if (project.id === "allcan") {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-violet-950 via-slate-950 to-[#0a0f1e] p-6 flex flex-col justify-between overflow-hidden">
        <div className="relative z-10 rounded-2xl border border-violet-500/30 bg-black/50 p-4 font-mono text-xs backdrop-blur-md transition-all duration-300 group-hover:border-violet-400/50 shadow-lg">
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
              <span className="text-cyan-300">Role-based access</span>
            </div>
          </div>
        </div>
        <div className="relative z-10 text-white">
          <div className="text-[10px] font-mono uppercase tracking-[.2em] text-violet-300">Product platform</div>
          <div className="mt-1 font-display text-3xl font-semibold tracking-tight">Built with a team.<br />Built to be used.</div>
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
  const catStyle = CATEGORY_STYLES[project.category];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.07 }}
      className="group min-w-0"
    >
      <SpotlightCard
        spotlightColor={catStyle.spotlight}
        className="project-card h-full rounded-[26px] border transition-transform duration-300 group-hover:-translate-y-1"
      >
        <div className="project-preview relative h-[245px] overflow-hidden">
          <ProjectVisualPreview project={project} />
          <span className="absolute left-5 top-5 z-10 rounded-full border border-white/15 bg-[#0d1729]/80 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
            {catStyle.label}
          </span>
          <Link href={`/projects/${project.id}`} aria-label={`Read the ${project.title} case study`} className="absolute inset-0 z-10 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-cyan-400" />
        </div>
        <div className="project-copy flex min-h-[220px] flex-col p-6">
          <div className="mb-3 flex items-center justify-between gap-3 text-[11px] font-medium uppercase tracking-[.12em] text-[var(--muted-text)]">
            <span>{project.year}</span>
            <span>{project.status === "live" ? "Live" : project.status === "in-progress" ? "In progress" : "Completed"}</span>
          </div>
          <Link href={`/projects/${project.id}`} className="group/title inline-flex items-start justify-between gap-4">
            <h3 className={`project-title project-title-${project.id} text-2xl leading-tight text-[var(--foreground)]`}>{project.title}</h3>
            <ArrowUpRight size={19} className="mt-1 shrink-0 text-[var(--muted-text)] transition-transform group-hover/title:-translate-y-1 group-hover/title:translate-x-1" />
          </Link>
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[var(--muted-text)]">{project.tagline}</p>
          <div className="mt-auto flex items-center justify-between gap-2 border-t border-[var(--line)] pt-4">
            <div className="flex flex-wrap gap-1.5">
              {project.tech.slice(0, 3).map((tech) => <span key={tech} className="project-tech rounded-full px-2.5 py-1 text-[10px] font-medium">{tech}</span>)}
            </div>
            <div className="flex shrink-0 gap-1">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-icon-link rounded-full p-1.5"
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
                  className="project-icon-link rounded-full p-1.5"
                  aria-label="Open web app"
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

  const priority = ["eduos", "nebula", "alferid", "allcan", "factory-mgmt"];
  const filtered = projects
    .filter((p) => activeTab === "all" || p.category === activeTab)
    .sort((a, b) => priority.indexOf(a.id) - priority.indexOf(b.id));

  return (
    <section id="projects" className="py-24 px-6 md:px-12 lg:px-24 bg-transparent relative overflow-hidden">
      {/* Background ambient lighting */}
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 z-0 hidden h-[700px] w-[800px] rounded-full blur-[160px] opacity-20 dark:block"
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
            <span className="eyebrow uppercase">
              SELECTED WORK / PROJECTS
            </span>
            <span className="h-px w-12 bg-cyan-400" />
          </div>
          <h2
            className="mt-4 font-display text-4xl font-bold text-slate-900 dark:text-white md:text-5xl"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Selected projects
          </h2>
          <p className="mt-2 font-sans text-base text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed">
            A closer look at the software I have built, from school operations to protocol research.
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
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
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


