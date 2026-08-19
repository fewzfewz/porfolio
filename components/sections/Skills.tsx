"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Server,
  Cpu,
  Layout,
  Terminal,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Code2,
  Database,
  Cloud,
  CheckCircle2,
} from "lucide-react";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import SpotlightCard from "@/components/ui/SpotlightCard";

type Skill = {
  name: string;
  level: "expert" | "strong" | "familiar";
  percentage: number;
  note?: string;
};

type SkillGroup = {
  domain: string;
  subtitle: string;
  icon: React.ReactNode;
  color: string;
  spotlight: string;
  badge: string;
  skills: Skill[];
};

const skillGroups: SkillGroup[] = [
  {
    domain: "Backend & Systems Architecture",
    subtitle: "High-Concurrency & Relational Schemas",
    icon: <Server className="h-5 w-5 text-cyan-400" />,
    color: "#06b6d4",
    spotlight: "rgba(6, 182, 212, 0.22)",
    badge: "Primary Strength",
    skills: [
      { name: "NestJS / Express", level: "expert", percentage: 95, note: "Modular architecture, DI & microservices" },
      { name: "ASP.NET Core 10", level: "strong", percentage: 88, note: "Clean architecture & multi-tenant APIs" },
      { name: "PostgreSQL & Prisma", level: "expert", percentage: 94, note: "RLS, connection pooling & migrations" },
      { name: "Redis", level: "strong", percentage: 86, note: "Distributed caching & pub/sub channels" },
      { name: "REST & GraphQL", level: "expert", percentage: 96, note: "Contract-first OpenAPI & schema design" },
      { name: "JWT & RBAC Middleware", level: "expert", percentage: 95, note: "Granular permission & session security" },
    ],
  },
  {
    domain: "Blockchain & Rust Protocol",
    subtitle: "Consensus Mechanisms & Memory Safety",
    icon: <Cpu className="h-5 w-5 text-violet-400" />,
    color: "#8b5cf6",
    spotlight: "rgba(139, 92, 246, 0.22)",
    badge: "Protocol Engineering",
    skills: [
      { name: "Rust", level: "strong", percentage: 88, note: "Engineered Nebula PoW blockchain" },
      { name: "Proof-of-Work Consensus", level: "strong", percentage: 86, note: "Difficulty adjustment algorithms" },
      { name: "P2P Gossip Network", level: "strong", percentage: 84, note: "Async node sync & peer discovery" },
      { name: "UTXO Transaction Engine", level: "strong", percentage: 85, note: "Mempool & double-spend prevention" },
      { name: "ECDSA & Cryptography", level: "strong", percentage: 82, note: "secp256k1 key generation & signing" },
      { name: "Smart Contracts & Web3", level: "familiar", percentage: 76, note: "Protocol standards & EVM integration" },
    ],
  },
  {
    domain: "Frontend & Reactive UI",
    subtitle: "Interactive & High-Performance Web",
    icon: <Layout className="h-5 w-5 text-emerald-400" />,
    color: "#10b981",
    spotlight: "rgba(16, 185, 129, 0.22)",
    badge: "Modern App Router",
    skills: [
      { name: "Next.js 16 (App Router)", level: "expert", percentage: 96, note: "SSR, SSG, streaming & server actions" },
      { name: "React 19 & TypeScript", level: "expert", percentage: 95, note: "Strict type safety & concurrent hooks" },
      { name: "Tailwind CSS v4", level: "expert", percentage: 98, note: "Modern CSS variables & fluid layout" },
      { name: "Framer Motion", level: "strong", percentage: 90, note: "Physics springs & layout animations" },
      { name: "Shadcn / Base UI", level: "strong", percentage: 92, note: "Radix-based accessible design systems" },
      { name: "State Management", level: "strong", percentage: 88, note: "Zustand, React Query & Context" },
    ],
  },
  {
    domain: "DevOps, Cloud & Tooling",
    subtitle: "CI/CD Pipelines & Server Infrastructure",
    icon: <Terminal className="h-5 w-5 text-orange-400" />,
    color: "#f97316",
    spotlight: "rgba(249, 115, 22, 0.22)",
    badge: "Infrastructure",
    skills: [
      { name: "Docker & Compose", level: "strong", percentage: 90, note: "Multi-stage builds & containerization" },
      { name: "Linux Administration", level: "strong", percentage: 92, note: "Kali & Arch daily driver & VPS config" },
      { name: "Git & GitHub Actions", level: "expert", percentage: 94, note: "Automated test & deploy workflows" },
      { name: "Nginx & Reverse Proxies", level: "strong", percentage: 88, note: "SSL certificates, proxy passes & gzip" },
      { name: "k3s Kubernetes", level: "familiar", percentage: 74, note: "Lightweight cluster orchestration" },
      { name: "cPanel & VPS Hosting", level: "strong", percentage: 90, note: "LiteSpeed & Node.js production configs" },
    ],
  },
];

const LEVEL_CONFIG: Record<string, { label: string; bg: string; text: string; bar: string }> = {
  expert: {
    label: "Expert",
    bg: "rgba(6,182,212,0.12)",
    text: "#06b6d4",
    bar: "from-cyan-500 to-cyan-400",
  },
  strong: {
    label: "Proficient",
    bg: "rgba(139,92,246,0.12)",
    text: "#8b5cf6",
    bar: "from-violet-500 to-violet-400",
  },
  familiar: {
    label: "Working Knowledge",
    bg: "rgba(100,116,139,0.12)",
    text: "#94a3b8",
    bar: "from-slate-500 to-slate-400",
  },
};

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 25 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" as const },
  transition: { duration: 0.5, ease: "easeOut" as const, delay },
});

export default function Skills() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section
      id="skills"
      className="relative py-24 px-6 md:px-12 lg:px-24 overflow-hidden bg-transparent"
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 hidden dark:block"
        style={{
          background:
            "radial-gradient(at 50% 50%, rgba(139,92,246,0.08) 0px, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div {...fadeUp(0)}>
          <div className="flex items-center gap-3">
            <span className="font-sans text-xs font-semibold tracking-widest text-cyan-400 uppercase">
              TECHNICAL EXPERTISE
            </span>
            <span className="h-px w-12 bg-cyan-400" />
          </div>
          <h2
            className="mt-4 font-display text-4xl font-bold text-slate-900 dark:text-white md:text-5xl"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Capabilities & Tech Stack
          </h2>
          <p className="mt-2 font-sans text-base text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed">
            A comprehensive breakdown of the languages, frameworks, protocol primitives, and infrastructure I work with in production.
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {/* Tile 1: Backend & Systems Architecture (Slides in from Left) */}
          <motion.div
            initial={{ opacity: 0, x: -45, y: 20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="lg:col-span-7"
          >
            <SpotlightCard
              spotlightColor={skillGroups[0].spotlight}
              className="h-full rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/65 dark:bg-slate-950/45 p-6 md:p-8 backdrop-blur-2xl transition-all duration-300 hover:border-cyan-500/40 shadow-xl dark:shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6 border-b border-slate-200 dark:border-white/10 pb-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 border border-cyan-500/25 shadow-inner">
                    {skillGroups[0].icon}
                  </div>
                  <div>
                    <h3
                      className="font-display text-xl font-bold text-slate-900 dark:text-white"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {skillGroups[0].domain}
                    </h3>
                    <span className="text-xs font-mono text-cyan-600 dark:text-cyan-400">{skillGroups[0].subtitle}</span>
                  </div>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/25">
                  <ShieldCheck className="h-3.5 w-3.5" /> {skillGroups[0].badge}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {skillGroups[0].skills.map((skill) => {
                  const cfg = LEVEL_CONFIG[skill.level];
                  return (
                    <div
                      key={skill.name}
                      className="flex flex-col justify-between rounded-2xl border border-slate-200/60 dark:border-white/5 bg-slate-50/80 dark:bg-white/[0.02] p-4 transition-all hover:border-cyan-500/30 hover:bg-slate-100/80 dark:hover:bg-white/[0.04]"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-sans text-sm font-semibold text-slate-900 dark:text-slate-200">
                          {skill.name}
                        </span>
                        <span
                          className="rounded-full px-2 py-0.5 text-[10px] font-mono font-medium"
                          style={{ background: cfg.bg, color: cfg.text }}
                        >
                          {cfg.label}
                        </span>
                      </div>
                      {skill.note && (
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug">
                          {skill.note}
                        </p>
                      )}
                      <div className="mt-3 w-full bg-slate-200/80 dark:bg-white/5 h-1 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${cfg.bar} rounded-full`}
                          style={{ width: `${skill.percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Tile 2: Blockchain & Rust (Slides in from Right) */}
          <motion.div
            initial={{ opacity: 0, x: 45, y: 20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="lg:col-span-5"
          >
            <SpotlightCard
              spotlightColor={skillGroups[1].spotlight}
              className="h-full rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/65 dark:bg-slate-950/45 p-6 md:p-8 backdrop-blur-2xl transition-all duration-300 hover:border-violet-500/40 shadow-xl dark:shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6 border-b border-slate-200 dark:border-white/10 pb-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/10 border border-violet-500/25 shadow-inner">
                    {skillGroups[1].icon}
                  </div>
                  <div>
                    <h3
                      className="font-display text-xl font-bold text-slate-900 dark:text-white"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {skillGroups[1].domain}
                    </h3>
                    <span className="text-xs font-mono text-violet-600 dark:text-violet-400">{skillGroups[1].subtitle}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {skillGroups[1].skills.map((skill) => {
                  const cfg = LEVEL_CONFIG[skill.level];
                  return (
                    <div
                      key={skill.name}
                      className="flex flex-col justify-between rounded-2xl border border-slate-200/60 dark:border-white/5 bg-slate-50/80 dark:bg-white/[0.02] p-3.5 transition-all hover:border-violet-500/30 hover:bg-slate-100/80 dark:hover:bg-white/[0.04]"
                    >
                      <div className="flex items-center justify-between">
                        <div className="font-sans text-sm font-semibold text-slate-900 dark:text-slate-200">
                          {skill.name}
                        </div>
                        <span
                          className="rounded-full px-2 py-0.5 text-[10px] font-mono font-medium shrink-0 ml-2"
                          style={{ background: cfg.bg, color: cfg.text }}
                        >
                          {cfg.label}
                        </span>
                      </div>
                      {skill.note && (
                        <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
                          {skill.note}
                        </div>
                      )}
                      <div className="mt-2.5 w-full bg-slate-200/80 dark:bg-white/5 h-1 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${cfg.bar} rounded-full`}
                          style={{ width: `${skill.percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Tile 3: Frontend & Reactive UI (Slides in from Left) */}
          <motion.div
            initial={{ opacity: 0, x: -45, y: 20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="lg:col-span-6"
          >
            <SpotlightCard
              spotlightColor={skillGroups[2].spotlight}
              className="h-full rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/65 dark:bg-slate-950/45 p-6 md:p-8 backdrop-blur-2xl transition-all duration-300 hover:border-emerald-500/40 shadow-xl dark:shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6 border-b border-slate-200 dark:border-white/10 pb-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 border border-emerald-500/25 shadow-inner">
                    {skillGroups[2].icon}
                  </div>
                  <div>
                    <h3
                      className="font-display text-xl font-bold text-slate-900 dark:text-white"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {skillGroups[2].domain}
                    </h3>
                    <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">{skillGroups[2].subtitle}</span>
                  </div>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/25">
                  <Zap className="h-3.5 w-3.5" /> Next.js 16 + React 19
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {skillGroups[2].skills.map((skill) => {
                  const cfg = LEVEL_CONFIG[skill.level];
                  return (
                    <div
                      key={skill.name}
                      className="flex flex-col justify-between rounded-2xl border border-slate-200/60 dark:border-white/5 bg-slate-50/80 dark:bg-white/[0.02] p-4 transition-all hover:border-emerald-500/30 hover:bg-slate-100/80 dark:hover:bg-white/[0.04]"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-sans text-sm font-semibold text-slate-900 dark:text-slate-200">
                          {skill.name}
                        </span>
                        <span
                          className="rounded-full px-2 py-0.5 text-[10px] font-mono font-medium"
                          style={{ background: cfg.bg, color: cfg.text }}
                        >
                          {cfg.label}
                        </span>
                      </div>
                      {skill.note && (
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug">
                          {skill.note}
                        </p>
                      )}
                      <div className="mt-3 w-full bg-slate-200/80 dark:bg-white/5 h-1 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${cfg.bar} rounded-full`}
                          style={{ width: `${skill.percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Tile 4: DevOps, Cloud & Tooling (Slides in from Right) */}
          <motion.div
            initial={{ opacity: 0, x: 45, y: 20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
            className="lg:col-span-6"
          >
            <SpotlightCard
              spotlightColor={skillGroups[3].spotlight}
              className="h-full rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/65 dark:bg-slate-950/45 p-6 md:p-8 backdrop-blur-2xl transition-all duration-300 hover:border-orange-500/40 shadow-xl dark:shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6 border-b border-slate-200 dark:border-white/10 pb-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/10 border border-orange-500/25 shadow-inner">
                    {skillGroups[3].icon}
                  </div>
                  <div>
                    <h3
                      className="font-display text-xl font-bold text-slate-900 dark:text-white"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {skillGroups[3].domain}
                    </h3>
                    <span className="text-xs font-mono text-orange-600 dark:text-orange-400">{skillGroups[3].subtitle}</span>
                  </div>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-orange-600 dark:text-orange-400 bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/25">
                  <Cloud className="h-3.5 w-3.5" /> Deployments
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {skillGroups[3].skills.map((skill) => {
                  const cfg = LEVEL_CONFIG[skill.level];
                  return (
                    <div
                      key={skill.name}
                      className="flex flex-col justify-between rounded-2xl border border-slate-200/60 dark:border-white/5 bg-slate-50/80 dark:bg-white/[0.02] p-4 transition-all hover:border-orange-500/30 hover:bg-slate-100/80 dark:hover:bg-white/[0.04]"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-sans text-sm font-semibold text-slate-900 dark:text-slate-200">
                          {skill.name}
                        </span>
                        <span
                          className="rounded-full px-2 py-0.5 text-[10px] font-mono font-medium"
                          style={{ background: cfg.bg, color: cfg.text }}
                        >
                          {cfg.label}
                        </span>
                      </div>
                      {skill.note && (
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug">
                          {skill.note}
                        </p>
                      )}
                      <div className="mt-3 w-full bg-slate-200/80 dark:bg-white/5 h-1 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${cfg.bar} rounded-full`}
                          style={{ width: `${skill.percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Bottom Banner: R&D & Continuous Learning (Slides in from Bottom) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="mt-8 rounded-3xl p-6 md:p-8 border border-cyan-500/30 bg-gradient-to-r from-cyan-50 via-violet-50/50 to-slate-50 dark:from-cyan-950/30 dark:via-violet-950/25 dark:to-slate-950/50 backdrop-blur-xl shadow-lg dark:shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-cyan-400 animate-pulse" />
              <h3
                className="font-display text-xl font-bold text-slate-900 dark:text-white"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Continuous Protocol R&D & Systems Exploration
              </h3>
            </div>
            <p className="font-sans text-sm text-slate-400 max-w-2xl leading-relaxed">
              Currently researching and engineering: zero-knowledge proof verification (ZKPs), distributed BFT consensus protocols, and low-latency asynchronous Rust pipelines.
            </p>
          </div>

          <button
            onClick={() => scrollTo("projects")}
            className="shrink-0 group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-cyan-300 px-6 py-3 text-xs font-mono font-bold text-[#0a0f1e] shadow-lg shadow-cyan-400/25 hover:brightness-110 transition-all duration-200 cursor-pointer"
          >
            <span>See Project Implementations</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}


