"use client";

import { motion } from "framer-motion";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

type Skill = {
  name: string;
  level: "expert" | "strong" | "familiar";
  note?: string;
};

type SkillGroup = {
  domain: string;
  icon: string;
  color: string;
  borderColor: string;
  skills: Skill[];
};

const skillGroups: SkillGroup[] = [
  {
    domain: "Backend & APIs",
    icon: "⚙️",
    color: "#06b6d4",
    borderColor: "rgba(6,182,212,0.3)",
    skills: [
      { name: "NestJS", level: "expert", note: "Primary backend framework" },
      { name: "Node.js", level: "expert", note: "Runtime for all JS backends" },
      { name: "Prisma ORM", level: "expert", note: "Database modeling & migrations" },
      { name: "PostgreSQL", level: "expert", note: "Primary database" },
      { name: "REST APIs", level: "expert", note: "Designed across 5+ projects" },
      { name: "JWT Auth", level: "strong", note: "Cookie & header-based auth" },
      { name: "GraphQL", level: "familiar", note: "Used in select projects" },
    ],
  },
  {
    domain: "Blockchain & Rust",
    icon: "⛓️",
    color: "#8b5cf6",
    borderColor: "rgba(139,92,246,0.3)",
    skills: [
      { name: "Rust", level: "strong", note: "Built Nebula blockchain in Rust" },
      { name: "Proof-of-Work", level: "strong", note: "Custom consensus mechanism" },
      { name: "P2P Networking", level: "strong", note: "Node discovery & sync" },
      { name: "UTXO Model", level: "strong", note: "Transaction model design" },
      { name: "Cryptography", level: "familiar", note: "Hashing, signing, verification" },
      { name: "Web3 Concepts", level: "familiar", note: "DeFi, smart contracts" },
    ],
  },
  {
    domain: "Frontend",
    icon: "🖥️",
    color: "#34d399",
    borderColor: "rgba(52,211,153,0.3)",
    skills: [
      { name: "Next.js", level: "expert", note: "App Router, SSR, SSG" },
      { name: "React", level: "expert", note: "Hooks, context, performance" },
      { name: "TypeScript", level: "strong", note: "All projects typed" },
      { name: "Tailwind CSS", level: "expert", note: "Primary styling approach" },
      { name: "Framer Motion", level: "strong", note: "Animations & transitions" },
      { name: "Shadcn/ui", level: "strong", note: "Component system" },
    ],
  },
  {
    domain: "Infrastructure & Tools",
    icon: "🛠️",
    color: "#fb923c",
    borderColor: "rgba(249,115,22,0.3)",
    skills: [
      { name: "Docker", level: "strong", note: "Containerization & compose" },
      { name: "Linux / Kali", level: "strong", note: "Daily development OS" },
      { name: "k3s", level: "familiar", note: "Lightweight Kubernetes" },
      { name: "Git & GitHub", level: "expert", note: "Version control & CI" },
      { name: "cPanel Deploy", level: "strong", note: "Full-stack cPanel deployments" },
      { name: "Nginx", level: "familiar", note: "Reverse proxy config" },
    ],
  },
];

const LEVEL_STYLES: Record<string, { bg: string; text: string; border: string }> = {
  expert: {
    bg: "rgba(6,182,212,0.15)",
    text: "#06b6d4",
    border: "rgba(6,182,212,0.2)",
  },
  strong: {
    bg: "rgba(139,92,246,0.15)",
    text: "#8b5cf6",
    border: "rgba(139,92,246,0.2)",
  },
  familiar: {
    bg: "rgba(100,116,139,0.15)",
    text: "#94a3b8",
    border: "rgba(100,116,139,0.2)",
  },
};

function SkillRow({ skill }: { skill: Skill }) {
  const ls = LEVEL_STYLES[skill.level];
  return (
    <div className="flex items-start justify-between py-2.5 border-b border-white/5 last:border-b-0">
      <div>
        <div className="font-sans text-sm font-medium text-slate-700 dark:text-slate-200">
          {skill.name}
        </div>
        {skill.note && (
          <div className="mt-0.5 font-sans text-xs text-slate-500 italic">
            {skill.note}
          </div>
        )}
      </div>
      <span
        className="shrink-0 rounded-full px-2.5 py-0.5 text-xs font-sans ml-3"
        style={{
          background: ls.bg,
          color: ls.text,
          border: `1px solid ${ls.border}`,
        }}
      >
        {skill.level}
      </span>
    </div>
  );
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" as const },
  transition: { duration: 0.5, ease: "easeOut" as const, delay },
});

export default function Skills() {
  const { scrollTo } = useSmoothScroll();
  return (
    <section
      id="skills"
      className="relative py-24 px-6 md:px-12 lg:px-24 overflow-hidden bg-background"
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 hidden dark:block"
        style={{
          background:
            "radial-gradient(at 50% 50%, rgba(139,92,246,0.06) 0px, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div {...fadeUp(0)}>
          <div className="flex items-center gap-3">
            <span className="font-sans text-xs font-semibold tracking-widest text-[#06b6d4]">
              EXPERTISE
            </span>
            <span className="h-px w-12 bg-[#06b6d4]" />
          </div>
          <h2
            className="mt-4 font-display text-4xl font-bold text-slate-900 dark:text-white md:text-5xl"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            My Tech Stack
          </h2>
          <p className="mt-2 font-sans text-base text-slate-400">
            Tools I reach for, and why I reach for them.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.domain}
              {...fadeUp(0.1 + i * 0.1)}
              className="rounded-2xl p-6 transition-all duration-200 hover:scale-[1.005]"
              style={{
                background: "var(--glass-bg)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: `1px solid ${group.borderColor}`,
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.borderColor = group.color)
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.borderColor = group.borderColor)
              }
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-xl"
                  style={{
                    background: "var(--cmd-icon-bg)",
                    border: "1px solid var(--glass-border)",
                  }}
                >
                  {group.icon}
                </div>
                <span
                  className="font-display text-lg font-semibold"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", color: group.color }}
                >
                  {group.domain}
                </span>
                <span className="ml-auto font-sans text-xs text-slate-500">
                  {group.skills.length} skills
                </span>
              </div>

              <div>
                {group.skills.map((skill) => (
                  <SkillRow key={skill.name} skill={skill} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          {...fadeUp(0.4)}
          className="mt-8 flex items-center justify-center gap-2 flex-wrap"
        >
          <span className="font-sans text-xs text-slate-500">
            Skill levels:
          </span>
          {(["expert", "strong", "familiar"] as const).map((level) => {
            const ls = LEVEL_STYLES[level];
            return (
              <span
                key={level}
                className="rounded-full px-2.5 py-0.5 text-xs font-sans"
                style={{
                  background: ls.bg,
                  color: ls.text,
                  border: `1px solid ${ls.border}`,
                }}
              >
                {level.charAt(0).toUpperCase() + level.slice(1)}
              </span>
            );
          })}
        </motion.div>

        <motion.div
          {...fadeUp(0.5)}
          className="mt-8 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          style={{
            background: "var(--glass-bg)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: "1px solid var(--glass-border)",
            borderLeft: "2px solid #06b6d4",
          }}
        >
          <div>
            <h3
              className="font-display text-lg font-semibold text-slate-900 dark:text-white"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Always learning.
            </h3>
            <p className="mt-1 font-sans text-sm text-slate-400">
              Currently exploring: advanced Rust patterns, distributed systems
              design, and zero-knowledge proofs.
            </p>
          </div>
          <a
            href="#projects"
            data-cursor-label="See Projects"
            className="shrink-0 font-sans text-sm text-[#06b6d4] hover:underline transition-colors duration-150"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("projects");
            }}
          >
            See what I&apos;m building &rarr;
          </a>
        </motion.div>
      </div>
    </section>
  );
}
