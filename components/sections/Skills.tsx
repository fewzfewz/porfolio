"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Braces, Database, Network, PanelsTopLeft } from "lucide-react";

const groups = [
  {
    number: "01",
    title: "Backend & data",
    icon: <Database size={21} />,
    summary: "APIs and data models for software that people use every day.",
    tools: ["ASP.NET Core", "NestJS", "Express", "PostgreSQL", "Redis"],
    example: "EduOS · per-school data and role-aware APIs",
    href: "/projects/eduos",
  },
  {
    number: "02",
    title: "Web interfaces",
    icon: <PanelsTopLeft size={21} />,
    summary: "Responsive products for staff, students, families, and teams.",
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "React Native"],
    example: "AlFerid · school and family workspaces",
    href: "/projects/alferid",
  },
  {
    number: "03",
    title: "Protocol engineering",
    icon: <Network size={21} />,
    summary: "Consensus, networking, execution, and the tests around them.",
    tools: ["Rust", "BFT", "libp2p", "revm", "RocksDB"],
    example: "Nebula · Rust layer-1 devnet",
    href: "/projects/nebula",
  },
  {
    number: "04",
    title: "Shipping & operations",
    icon: <Braces size={21} />,
    summary: "Container builds, deployment, observability, and everyday debugging.",
    tools: ["Docker", "Linux", "GitHub Actions", "Nginx", "OpenAPI"],
    example: "AllCan · product delivery and infrastructure",
    href: "/projects/allcan",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <p className="eyebrow mb-4">PRACTICE / TOOLS</p>
          <h2 className="font-display text-4xl font-bold tracking-tight text-[var(--foreground)] md:text-5xl">What I work with</h2>
          <p className="mt-4 leading-relaxed text-[var(--muted-text)]">The tools change with the project. These are the areas where I spend most of my time.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {groups.map((group, index) => (
            <motion.article
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="case-card rounded-[26px] border p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-[var(--site-accent)]">{group.icon}</span>
                <span className="font-mono text-xs text-[var(--muted-text)]">{group.number} / 04</span>
              </div>
              <h3 className="mt-7 font-display text-2xl font-semibold tracking-tight text-[var(--foreground)]">{group.title}</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--muted-text)]">{group.summary}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {group.tools.map((tool) => <span key={tool} className="project-tech rounded-full px-3 py-1.5 text-xs">{tool}</span>)}
              </div>
              <Link href={group.href} className="mt-7 flex items-center justify-between gap-3 border-t border-[var(--line)] pt-4 text-sm font-medium text-[var(--site-accent)] hover:underline">
                <span>{group.example}</span><ArrowUpRight size={17} className="shrink-0" />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
