"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowRight, ExternalLink, GitBranch } from "lucide-react";
import { useRouter } from "next/navigation";
import { projects, type Project } from "@/lib/data";

const TABS = [
  { label: "All", value: "all" },
  { label: "Blockchain", value: "blockchain" },
  { label: "Full-Stack", value: "fullstack" },
  { label: "SaaS", value: "saas" },
  { label: "Systems", value: "systems" },
] as const;

const CATEGORY_STYLES: Record<string, { text: string; border: string; bg: string }> = {
  blockchain: { text: "text-cyan-400", border: "border-cyan-500/20", bg: "bg-cyan-500/10" },
  fullstack: { text: "text-violet-400", border: "border-violet-500/20", bg: "bg-violet-500/10" },
  systems: { text: "text-emerald-400", border: "border-emerald-500/20", bg: "bg-emerald-500/10" },
  saas: { text: "text-blue-400", border: "border-blue-500/20", bg: "bg-blue-500/10" },
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false);
  const router = useRouter();

  const sizeClass =
    project.size === "large" ? "lg:col-span-2 h-72" : project.size === "medium" ? "h-60" : "h-52";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, delay: index * 0.08 }}
      data-cursor-label="View Case Study"
      className={`${sizeClass} relative rounded-2xl overflow-hidden cursor-pointer group`}
      style={{
        background: "var(--glass-bg)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: "1px solid var(--glass-border)",
      }}
      onClick={() => router.push(`/projects/${project.id}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ scale: 1.01 }}
    >
      {project.image ? (
        <div className="absolute inset-0">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 66vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-[#0a0f1e]/70 to-[#0a0f1e]/20" />
          <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-30`} />
        </div>
      ) : (
        <>
          <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-[#0a0f1e]/60 to-transparent" />
        </>
      )}

      <div
        className={`absolute top-4 left-4 z-10 inline-flex items-center rounded-full px-3 py-1 text-xs font-sans border ${CATEGORY_STYLES[project.category].bg} ${CATEGORY_STYLES[project.category].text} ${CATEGORY_STYLES[project.category].border}`}
      >
        {project.category === "fullstack" ? "Full-Stack" : project.category === "saas" ? "SaaS" : project.category.charAt(0).toUpperCase() + project.category.slice(1)}
      </div>

      <div className="absolute top-4 right-4 z-10 flex gap-1">
        {project.tech.slice(0, 3).map((t) => (
          <span
            key={t}
            className="rounded-full px-2 py-0.5 text-xs text-slate-400 font-sans"
            style={{
              background: "var(--glass-bg)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: "1px solid var(--glass-border)",
            }}
          >
            {t}
          </span>
        ))}
      </div>

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 z-20 flex items-center justify-center"
            style={{
              background: "rgba(10,15,30,0.6)",
              backdropFilter: "blur(4px)",
              WebkitBackdropFilter: "blur(4px)",
            }}
          >
            <div className="flex flex-col items-center gap-1">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#06b6d4] text-[#0a0f1e]">
                <ArrowUpRight className="h-5 w-5" />
              </div>
              <span className="text-xs text-white/80 font-sans">View Case Study</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-0 left-0 right-0 z-10 p-5">
        <h3
          className="font-display text-lg font-bold text-slate-900 dark:text-white"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {project.title}
        </h3>
        <p className="mt-1 font-sans text-sm text-slate-400 leading-relaxed line-clamp-2">
          {project.description}
        </p>
        <div className="mt-2 flex items-center justify-between">
          <span className="font-sans text-xs text-slate-500">
            {project.tech.length > 3 ? `+${project.tech.length - 3} more` : ""}
          </span>
          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-[#06b6d4] transition-colors duration-150"
                onClick={(e) => e.stopPropagation()}
              >
                <GitBranch className="h-4 w-4" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-[#06b6d4] transition-colors duration-150"
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>

      <div
        className="absolute inset-0 rounded-2xl pointer-events-none transition-colors duration-200 group-hover:border-white/20"
        style={{ border: "1px solid var(--glass-border)" }}
      />
    </motion.div>
  );
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const filtered = projects
    .filter((p) => activeTab === "all" || p.category === activeTab)
    .sort((a, b) => (a.featured === b.featured ? 0 : a.featured ? -1 : 1));

  return (
    <section id="projects" className="py-24 px-6 md:px-12 lg:px-24 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3">
            <span className="font-sans text-xs font-semibold tracking-widest text-[#06b6d4]">
              SELECTED WORK
            </span>
            <span className="h-px w-12 bg-[#06b6d4]" />
          </div>
          <h2
            className="mt-4 font-display text-4xl font-bold text-slate-900 dark:text-white md:text-5xl"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Things I&apos;ve Built
          </h2>
          <p className="mt-2 font-sans text-base text-slate-400">
            A mix of systems, products, and experiments — all shipped.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mt-8 flex flex-wrap gap-2"
        >
          {TABS.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`rounded-full px-5 py-2 text-sm font-sans cursor-pointer transition-all duration-150 ${
                activeTab === tab.value
                  ? "bg-[#06b6d4] text-[#0a0f1e] font-medium"
                  : "text-slate-400 hover:text-white"
              }`}
              style={
                activeTab !== tab.value
                  ? {
                      background: "var(--glass-bg)",
                      backdropFilter: "blur(12px)",
                      WebkitBackdropFilter: "blur(12px)",
                      border: "1px solid var(--glass-border)",
                    }
                  : {}
              }
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        <motion.div
          layout
          className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 flex justify-center"
        >
          <a
            href="https://github.com/fewzfewz"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-sans text-sm text-slate-400 hover:text-[#06b6d4] transition-colors duration-150"
          >
            See all projects on GitHub
            <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
