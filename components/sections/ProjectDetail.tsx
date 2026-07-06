"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ExternalLink,
  GitBranch,
  CheckCircle,
  Quote,
  User,
  Calendar,
  Tag,
} from "lucide-react";
import Link from "next/link";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import type { Project } from "@/lib/data";

const CATEGORY_STYLES: Record<string, { text: string; border: string; bg: string }> = {
  blockchain: { text: "text-cyan-400", border: "border-cyan-500/20", bg: "bg-cyan-500/10" },
  fullstack: { text: "text-violet-400", border: "border-violet-500/20", bg: "bg-violet-500/10" },
  systems: { text: "text-emerald-400", border: "border-emerald-500/20", bg: "bg-emerald-500/10" },
  saas: { text: "text-blue-400", border: "border-blue-500/20", bg: "bg-blue-500/10" },
};

const STATUS_CONFIG: Record<string, { dot: string; label: string }> = {
  live: { dot: "bg-green-400", label: "Live" },
  "in-progress": { dot: "bg-cyan-400", label: "In Progress" },
  completed: { dot: "bg-slate-400", label: "Completed" },
};

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" as const },
  transition: { duration: 0.5, ease: "easeOut" as const, delay },
});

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
    <main className="min-h-screen bg-background overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mt-32 mb-12"
        >
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-sm font-sans text-slate-400 hover:text-cyan-400 transition-colors duration-150 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-sans border ${catStyle.bg} ${catStyle.text} ${catStyle.border}`}
              >
                {project.category === "fullstack"
                  ? "Full-Stack"
                  : project.category === "saas"
                    ? "SaaS"
                    : project.category.charAt(0).toUpperCase() + project.category.slice(1)}
              </span>

              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-sans text-slate-400"
                style={{
                  background: "var(--glass-bg)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid var(--glass-border)",
                }}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${statusConf.dot}`} />
                {statusConf.label}
              </span>

              {project.year && (
                <span className="text-xs font-sans text-slate-500 ml-1">{project.year}</span>
              )}
            </div>

            <div className="flex items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-sans text-slate-400 hover:text-cyan-400 transition-all duration-150"
                  style={{
                    background: "var(--glass-bg)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid var(--glass-border)",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(6,182,212,0.3)")}
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")
                  }
                >
                  <GitBranch className="h-4 w-4" />
                  View Code
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-sans font-medium"
                  style={{
                    background: "#06b6d4",
                    color: "#0a0f1e",
                  }}
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
              )}
            </div>
          </div>

          <h1
            className="mt-6 font-display text-4xl md:text-6xl font-bold text-slate-900 dark:text-white"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {project.title}
          </h1>
          <p className="mt-3 text-lg font-sans text-slate-400 leading-relaxed">
            {project.tagline}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-sans text-slate-400"
              style={{
                background: "var(--glass-bg)",
                backdropFilter: "blur(12px)",
                border: "1px solid var(--glass-border)",
              }}
            >
              <User className="h-3 w-3" />
              {project.role}
            </span>
            {project.year && (
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-sans text-slate-400"
                style={{
                  background: "var(--glass-bg)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid var(--glass-border)",
                }}
              >
                <Calendar className="h-3 w-3" />
                {project.year}
              </span>
            )}
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-sans text-slate-400"
              style={{
                background: "var(--glass-bg)",
                backdropFilter: "blur(12px)",
                border: "1px solid var(--glass-border)",
              }}
            >
              <Tag className="h-3 w-3" />
              {project.category}
            </span>
          </div>
        </motion.div>

        <div
          className="mt-8 h-px w-full"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(6,182,212,0.3), transparent)",
          }}
        />
      </div>

      {project.image && (
        <div className="max-w-4xl mx-auto px-6 mt-8 mb-12">
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden border shadow-2xl shadow-black/50" style={{ borderColor: "var(--glass-border)" }}>
            <Image
              src={project.image}
              alt={`${project.title} screenshot`}
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 896px"
              priority
            />
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0a0f1e]/60 to-transparent" />
          </div>
          <p className="text-xs text-slate-600 text-center mt-3">
            {project.title} &mdash; {project.tagline}
          </p>
        </div>
      )}

      <div className="max-w-4xl mx-auto px-6 mt-12 lg:grid lg:grid-cols-3 lg:gap-12">
        <div className="lg:col-span-2 space-y-14">
          <motion.div {...fadeUp(0)}>
            <span className="font-sans text-xs font-semibold tracking-widest text-cyan-400">
              THE PROBLEM
            </span>
            <div
              className="mt-3 pl-5 py-3 border-l-2 border-cyan-500"
              style={{
                background: "var(--subtle-bg)",
              }}
            >
              <p className="text-base font-sans text-slate-400 dark:text-slate-300 leading-relaxed">
                {project.problem}
              </p>
            </div>
          </motion.div>

          <motion.div {...fadeUp(0.1)}>
            <span className="font-sans text-xs font-semibold tracking-widest text-cyan-400">
              THE APPROACH
            </span>
            <p className="mt-3 text-base font-sans text-slate-400 leading-relaxed">
              {project.approach}
            </p>
          </motion.div>

          <motion.div {...fadeUp(0.2)}>
            <span className="font-sans text-xs font-semibold tracking-widest text-cyan-400">
              TECHNICAL BREAKDOWN
            </span>
            <div className="mt-4 space-y-8">
              {project.sections.map((section, i) => (
                <div key={i}>
                  <h3
                    className="font-display text-lg font-semibold text-slate-900 dark:text-white"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {section.title}
                  </h3>
                  <p className="mt-2 text-base font-sans text-slate-400 leading-relaxed">
                    {section.content}
                  </p>
                  {i < project.sections.length - 1 && (
                    <div className="mt-6 border-b border-white/5" />
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...fadeUp(0.3)}>
            <span className="font-sans text-xs font-semibold tracking-widest text-cyan-400">
              CHALLENGES
            </span>
            <div className="mt-4 space-y-3">
              {project.challenges.map((challenge, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-orange-400 font-sans text-sm flex-shrink-0 mt-0.5">
                    &rarr;
                  </span>
                  <p className="text-sm font-sans text-slate-400 leading-relaxed">{challenge}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...fadeUp(0.35)}>
            <span className="font-sans text-xs font-semibold tracking-widest text-cyan-400">
              RESULTS
            </span>
            <div className="mt-4 space-y-3">
              {project.results.map((result, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                  <p className="text-sm font-sans text-slate-600 dark:text-slate-300 leading-relaxed">{result}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...fadeUp(0.4)}>
            <span className="font-sans text-xs font-semibold tracking-widest text-cyan-400">
              WHAT I LEARNED
            </span>
            <div
              className="mt-4 rounded-2xl p-6"
              style={{
                background: "var(--glass-bg)",
                backdropFilter: "blur(12px)",
                border: "1px solid var(--glass-border)",
              }}
            >
              <Quote className="h-5 w-5 text-cyan-400 mb-3" />
              <p className="text-base font-sans text-slate-600 dark:text-slate-300 leading-relaxed italic">
                {project.learnings}
              </p>
            </div>
          </motion.div>
        </div>

        <div className="lg:col-span-1 mt-12 lg:mt-0">
          <div className="lg:sticky lg:top-24 space-y-4">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="rounded-2xl p-5"
              style={{
                background: "var(--glass-bg)",
                backdropFilter: "blur(12px)",
                border: "1px solid var(--glass-border)",
              }}
            >
              <h3
                className="font-display text-sm font-semibold text-slate-900 dark:text-white mb-4"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Tech Stack
              </h3>
              <div className="space-y-0">
                {project.techDetails.map((td, i) => (
                  <div key={td.name}>
                    <div className="py-3">
                      <div className="text-sm font-medium font-sans text-slate-700 dark:text-slate-200">{td.name}</div>
                      <div className="mt-0.5 text-xs font-sans text-slate-500 leading-relaxed">
                        {td.reason}
                      </div>
                    </div>
                    {i < project.techDetails.length - 1 && (
                      <div className="border-b border-white/5" />
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="rounded-2xl p-5"
              style={{
                background: "var(--glass-bg)",
                backdropFilter: "blur(12px)",
                border: "1px solid var(--glass-border)",
              }}
            >
              <h3
                className="font-display text-sm font-semibold text-slate-900 dark:text-white mb-4"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Quick Facts
              </h3>
              <div className="space-y-0">
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-sm font-sans text-slate-500">Status</span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-sans text-slate-700 dark:text-slate-200">
                    <span className={`h-1.5 w-1.5 rounded-full ${statusConf.dot}`} />
                    {statusConf.label}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-sm font-sans text-slate-500">Year</span>
                  <span className="text-sm font-sans text-slate-700 dark:text-slate-200">{project.year}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-sm font-sans text-slate-500">Category</span>
                  <span className={`text-sm font-sans ${catStyle.text}`}>
                    {project.category === "fullstack"
                      ? "Full-Stack"
                      : project.category === "saas"
                        ? "SaaS"
                        : project.category.charAt(0).toUpperCase() + project.category.slice(1)}
                  </span>
                </div>
              </div>
            </motion.div>

            {(project.githubUrl || project.liveUrl) && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.35 }}
                className="rounded-2xl p-5"
                style={{
                  background: "var(--glass-bg)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid var(--glass-border)",
                }}
              >
                <h3
                className="font-display text-sm font-semibold text-slate-900 dark:text-white mb-4"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Links
                </h3>
                <div className="space-y-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-xl p-3 text-sm font-sans text-slate-600 dark:text-slate-300 hover:text-cyan-400 transition-all duration-150"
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
                      <GitBranch className="h-4 w-4" />
                      View Source Code
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-xl p-3 text-sm font-sans font-medium"
                      style={{
                        background: "#06b6d4",
                        color: "#0a0f1e",
                      }}
                    >
                      <ExternalLink className="h-4 w-4" />
                      View Live Demo
                    </a>
                  )}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 mt-16">
        <motion.div {...fadeUp(0.1)}>
          <span className="font-sans text-xs font-semibold tracking-widest text-cyan-400">
            BUILT WITH
          </span>
          <div className="mt-4 flex flex-wrap gap-3">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-xl px-4 py-2.5 text-sm font-sans font-medium text-slate-600 dark:text-slate-300 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-150"
                style={{
                  background: "var(--glass-bg)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid var(--glass-border)",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {related.length > 0 && (
        <div className="max-w-4xl mx-auto px-6 mt-16 mb-24">
          <motion.div {...fadeUp(0.1)}>
            <span className="font-sans text-xs font-semibold tracking-widest text-cyan-400">
              MORE PROJECTS
            </span>
            <h2
              className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white mb-8"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Keep Exploring
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {related.map((r, i) => {
                const rCat = CATEGORY_STYLES[r.category];
                return (
                  <motion.div
                    key={r.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="relative rounded-2xl overflow-hidden cursor-pointer min-h-[180px] border transition-all duration-200 hover:scale-[1.02] group"
                    style={{
                      background: "var(--glass-bg)",
                      backdropFilter: "blur(12px)",
                      borderColor: "var(--glass-border)",
                    }}
                    onClick={() => router.push(`/projects/${r.id}`)}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.borderColor = "var(--glass-border-hover)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.borderColor = "var(--glass-border)")
                    }
                  >
                    {r.image ? (
                      <>
                        <Image
                          src={r.image}
                          alt={r.title}
                          fill
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 448px"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-[#0a0f1e]/60 to-transparent" />
                      </>
                    ) : (
                      <div className={`absolute inset-0 bg-gradient-to-br ${r.gradient}`} />
                    )}
                    <div className="relative z-10 p-5 flex flex-col justify-between h-full">
                      <span
                        className={`inline-flex self-start items-center rounded-full px-3 py-1 text-xs font-sans border ${rCat.bg} ${rCat.text} ${rCat.border}`}
                      >
                        {r.category === "fullstack"
                          ? "Full-Stack"
                          : r.category === "saas"
                            ? "SaaS"
                            : r.category.charAt(0).toUpperCase() + r.category.slice(1)}
                      </span>
                      <div>
                        <h3
                          className="font-display text-lg font-bold text-slate-900 dark:text-white"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {r.title}
                        </h3>
                        <p className="mt-1 text-sm font-sans text-slate-400 line-clamp-2">
                          {r.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      )}

      <div
        className="border-t py-16"
        style={{ borderColor: "var(--glass-border)" }}
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2
            className="font-display text-2xl font-bold text-slate-900 dark:text-white"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Interested in working together?
          </h2>
          <p className="mt-2 text-base font-sans text-slate-400">
            I&apos;m open to remote roles, freelance contracts, and interesting collaborations.
          </p>
          <div className="mt-8 flex flex-row items-center justify-center gap-4">
            <Link
              href="/#contact"
              className="inline-flex items-center rounded-full px-6 py-3 text-sm font-sans font-semibold"
              style={{
                background: "#06b6d4",
                color: "#0a0f1e",
              }}
              onClick={(e) => {
                e.preventDefault();
                scrollTo("contact");
              }}
            >
              Get In Touch
            </Link>
            <button
              onClick={() => router.back()}
              className="inline-flex items-center rounded-full px-6 py-3 text-sm font-sans text-slate-600 dark:text-slate-300 transition-colors duration-150 cursor-pointer"
              style={{
                background: "var(--glass-bg)",
                backdropFilter: "blur(12px)",
                border: "1px solid var(--glass-border)",
              }}
            >
              Back to Projects
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
