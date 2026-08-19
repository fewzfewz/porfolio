"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform, useInView } from "framer-motion";
import { Quote, Sparkles } from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Magnetic from "@/components/ui/Magnetic";

const STATS = [
  { value: 2, suffix: "+", label: "Years Experience" },
  { value: 10, suffix: "+", label: "Projects Shipped" },
  { value: 1, suffix: "", label: "Rust Blockchain" },
  { value: Infinity, suffix: "", label: "Curiosity & Grit" },
];

function AnimatedStat({ stat }: { stat: (typeof STATS)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  if (!isFinite(stat.value)) {
    return (
      <SpotlightCard
        spotlightColor="rgba(6, 182, 212, 0.2)"
        className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-slate-950/60 p-4 text-center cursor-default backdrop-blur-md transition-all duration-300 hover:border-cyan-500/40 shadow-sm dark:shadow-md"
      >
        <div
          className="font-display text-2xl font-bold text-cyan-600 dark:text-cyan-400"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          ∞
        </div>
        <div className="mt-1 font-sans text-xs text-slate-600 dark:text-slate-400">{stat.label}</div>
      </SpotlightCard>
    );
  }

  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 50, damping: 20 });
  const rounded = useTransform(spring, (v) => Math.round(v));

  if (inView) mv.set(stat.value);

  return (
    <div ref={ref}>
      <SpotlightCard
        spotlightColor="rgba(6, 182, 212, 0.2)"
        className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-slate-950/60 p-4 text-center cursor-default backdrop-blur-md transition-all duration-300 hover:border-cyan-500/40 shadow-sm dark:shadow-md"
      >
        <div
          className="font-display text-2xl font-bold text-cyan-600 dark:text-cyan-400 flex items-center justify-center gap-0.5"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          <motion.span>{rounded}</motion.span>
          <span>{stat.suffix}</span>
        </div>
        <div className="mt-1 font-sans text-xs text-slate-600 dark:text-slate-400">{stat.label}</div>
      </SpotlightCard>
    </div>
  );
}

function InteractiveTiltAvatar() {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-150, 150], [12, -12]), { stiffness: 300, damping: 25 });
  const rotateY = useSpring(useTransform(x, [-150, 150], [-12, 12]), { stiffness: 300, damping: 25 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative max-w-sm mx-auto cursor-pointer"
    >
      <div
        className="absolute -bottom-3 -right-3 z-[-1] rounded-2xl border transition-transform duration-300"
        style={{
          width: "calc(100% - 16px)",
          height: "calc(100% - 16px)",
          borderColor: "rgba(6,182,212,0.35)",
          background: "radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)",
        }}
      />
      <div className="relative aspect-square overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/60 backdrop-blur-xl shadow-xl dark:shadow-2xl">
        <Image
          src="/images/profile.jpg"
          alt="Fewzan Abdulkerim"
          fill
          className="object-cover transition-transform duration-500 hover:scale-105"
          onError={(e) => {
            const t = e.currentTarget;
            t.style.display = "none";
            const p = t.parentElement;
            if (p) {
              const fallback = document.createElement("div");
              fallback.className =
                "flex h-full w-full items-center justify-center bg-gradient-to-br from-cyan-500 to-violet-600";
              const initials = document.createElement("span");
              initials.className =
                "font-display text-6xl font-bold text-white tracking-wider";
              initials.style.fontFamily = "'Space Grotesk', sans-serif";
              initials.textContent = "FA";
              fallback.appendChild(initials);
              p.appendChild(fallback);
            }
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-[45%] pointer-events-none"
          style={{
            background: "linear-gradient(transparent, #0a0f1e)",
          }}
        />
        <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between text-xs text-white font-mono">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Addis Ababa, ET
          </span>
          <span className="text-cyan-300 font-semibold">fewz.dev</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 md:px-12 lg:px-24 bg-transparent relative overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-6xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-12"
        >
          <span className="font-sans text-xs font-semibold tracking-widest text-cyan-600 dark:text-cyan-400 uppercase">
            ENGINEERING PHILOSOPHY & ABOUT
          </span>
          <span className="h-px w-12 bg-cyan-500" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Avatar and Stats Column (Slides in from Left) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <InteractiveTiltAvatar />

            <div className="mt-8 grid grid-cols-2 gap-3 max-w-sm mx-auto">
              {STATS.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.12, ease: "easeOut" }}
                >
                  <AnimatedStat stat={stat} />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Text and Philosophy Column (Slides in from Right) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-center"
          >
            <h2
              className="font-display text-3xl font-bold text-slate-900 dark:text-white md:text-5xl leading-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              I engineer <span className="text-cyan-600 dark:text-cyan-400">robust systems</span>,
              <br />
              not just <span className="text-violet-600 dark:text-violet-400">code</span>.
            </h2>

            <div className="mt-6 space-y-4 font-sans text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              <p>
                I&apos;m a full-stack and blockchain engineer based in Addis
                Ababa, Ethiopia. As technical co-founder at AllCan, I shaped
                the core architecture, led full-stack engineering, and delivered
                fault-tolerant products to thousands of active users.
              </p>
              <p>
                My focus centers on the intersection of deep backend architecture and
                protocol-level systems design. From multi-tenant SaaS platforms (.NET 10 & NestJS) to{" "}
                <span className="text-cyan-600 dark:text-cyan-400 font-medium">Nebula</span> — a
                proof-of-work blockchain I engineered from the ground up in{" "}
                <span className="text-violet-600 dark:text-violet-400 font-medium">Rust</span> — I
                strive to master data integrity, concurrency, and protocol correctness.
              </p>
              <p>
                I am actively seeking remote opportunities, technical leadership roles, and ambitious freelance collaborations.
              </p>
            </div>

            {/* Philosophy quote card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-6 rounded-2xl p-5 border border-cyan-500/30 bg-cyan-50/70 dark:bg-gradient-to-r dark:from-cyan-950/20 dark:to-transparent backdrop-blur-md shadow-md"
            >
              <div className="flex items-center gap-2 mb-2">
                <Quote className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                <span className="font-mono text-xs text-cyan-600 dark:text-cyan-400 font-semibold">Core Principle</span>
              </div>
              <p className="font-sans text-sm italic text-slate-800 dark:text-slate-300 leading-relaxed">
                &ldquo;Clean architecture isn&apos;t a luxury — it&apos;s the difference between a system that scales gracefully and one that collapses under its own weight.&rdquo;
              </p>
            </motion.div>

            {/* Magnetic Links */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8 flex items-center gap-4 flex-wrap"
            >
              <Magnetic strength={0.25}>
                <a
                  href="https://github.com/fewzfewz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/5 hover:border-cyan-500/50 px-4 py-2 text-xs font-mono text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-200 backdrop-blur-md shadow-sm"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12 24 5.37 18.63 0 12 0z" />
                  </svg>
                  <span>github.com/fewzfewz</span>
                </a>
              </Magnetic>

              <Magnetic strength={0.25}>
                <a
                  href="https://linkedin.com/in/fewzan-abdulkerim-7b8204299"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/5 hover:border-cyan-500/50 px-4 py-2 text-xs font-mono text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-200 backdrop-blur-md shadow-sm"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  <span>LinkedIn Profile</span>
                </a>
              </Magnetic>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

