"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform, useInView } from "framer-motion";
import { MapPin, Mail, Quote } from "lucide-react";

const STATS = [
  { value: 3, suffix: "+", label: "Years Building" },
  { value: 10, suffix: "+", label: "Projects Shipped" },
  { value: 1, suffix: "", label: "Blockchain Built" },
  { value: Infinity, suffix: "", label: "Coffee Consumed" },
];

function AnimatedStat({ stat }: { stat: (typeof STATS)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  if (!isFinite(stat.value)) {
    return (
      <motion.div
        whileHover={{ scale: 1.03 }}
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="rounded-xl p-4 text-center cursor-default transition-colors duration-150"
        style={{
          background: "var(--glass-bg)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          border: "1px solid var(--glass-border)",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--glass-border-hover)")}
        onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--glass-border)")}
      >
        <div
          className="font-display text-2xl font-bold text-[#06b6d4]"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          ∞
        </div>
        <div className="mt-1 font-sans text-xs text-slate-400">{stat.label}</div>
      </motion.div>
    );
  }

  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 50, damping: 20 });
  const rounded = useTransform(spring, (v) => Math.round(v));

  if (inView) mv.set(stat.value);

  return (
    <motion.div
      ref={ref}
      whileHover={{ scale: 1.03 }}
      className="rounded-xl p-4 text-center cursor-default transition-colors duration-150"
      style={{
        background: "var(--glass-bg)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: "1px solid var(--glass-border)",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--glass-border-hover)")}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--glass-border)")}
    >
      <div
        className="font-display text-2xl font-bold text-[#06b6d4]"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        <motion.span>{rounded}</motion.span>
        {stat.suffix}
      </div>
      <div className="mt-1 font-sans text-xs text-slate-400">{stat.label}</div>
    </motion.div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 md:px-12 lg:px-24 bg-slate-50 dark:bg-transparent"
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
          <span className="font-sans text-xs font-semibold tracking-widest text-[#06b6d4]">
            ABOUT ME
          </span>
          <span className="h-px w-12 bg-[#06b6d4]" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="relative max-w-sm mx-auto">
              <div
                className="absolute -bottom-2 -right-2 z-[-1] rounded-2xl border"
                style={{
                  width: "calc(100% - 16px)",
                  height: "calc(100% - 16px)",
                  borderColor: "rgba(6,182,212,0.3)",
                  bottom: "-8px",
                  right: "-8px",
                }}
              />
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 dark:border-white/10 bg-white dark:bg-transparent">
                <Image
                  src="/images/profile.jpg"
                  alt="Fewzan Abdulkerim"
                  fill
                  className="object-cover"
                  onError={(e) => {
                    const t = e.currentTarget;
                    t.style.display = "none";
                    const p = t.parentElement;
                    if (p) {
                      const fallback = document.createElement("div");
                      fallback.className =
                        "flex h-full w-full items-center justify-center";
                      fallback.style.background =
                        "linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)";
                      const initials = document.createElement("span");
                      initials.className =
                        "font-display text-5xl font-bold text-slate-900 dark:text-white";
                      initials.style.fontFamily =
                        "'Space Grotesk', sans-serif";
                      initials.textContent = "FA";
                      fallback.appendChild(initials);
                      p.appendChild(fallback);
                    }
                  }}
                />
                <div
                  className="absolute bottom-0 left-0 right-0 h-[40%]"
                  style={{
                    background:
                      "linear-gradient(transparent, #0a0f1e)",
                  }}
                />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 max-w-sm mx-auto">
              {STATS.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <AnimatedStat stat={stat} />
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col justify-center"
          >
            <h2
              className="font-display text-3xl font-bold text-slate-900 dark:text-white md:text-4xl"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              I build{" "}
              <span className="text-[#06b6d4]">systems</span>,
              <br />
              not just{" "}
              <span className="text-[#06b6d4]">software</span>.
            </h2>

            <div className="mt-6 space-y-4 font-sans text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              <p>
                I&apos;m a full-stack and blockchain engineer based in Addis
                Ababa, Ethiopia. I co-founded AllCan, where I served as
                technical lead — designing architecture, leading development,
                and shipping real products to real users.
              </p>
              <p>
                My work lives at the intersection of backend depth and systems
                thinking. From NestJS multi-tenant platforms to{" "}
                <span className="text-[#06b6d4] font-medium">Nebula</span> — a
                proof-of-work blockchain I built from scratch in{" "}
                <span className="text-[#06b6d4] font-medium">Rust</span> — I
                gravitate toward problems that require understanding how things
                work at the infrastructure level.
              </p>
              <p>
                I&apos;m currently open to remote opportunities and freelance
                collaborations. If you&apos;re building something ambitious,
                I&apos;d like to hear about it.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-6 rounded-xl p-5 border-l-2 border-[#06b6d4]"
              style={{
                background: "var(--glass-bg)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: "1px solid var(--glass-border)",
                borderLeft: "2px solid #06b6d4",
              }}
            >
              <Quote className="h-4 w-4 text-[#06b6d4] mb-2" />
              <p className="font-sans text-sm italic text-slate-400 dark:text-slate-300">
                Clean architecture isn&apos;t a luxury — it&apos;s the
                difference between a system that scales and one that collapses
                under its own weight.
              </p>
              <p className="mt-2 font-sans text-xs text-slate-500">
                — how I approach every project
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-6 flex items-center gap-6"
            >
              <a
                href="https://github.com/fewzfewz"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-slate-400 hover:text-[#06b6d4] transition-colors duration-150"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12 24 5.37 18.63 0 12 0z" />
                </svg>
                github.com/fewzfewz
              </a>
              <a
                href="https://linkedin.com/in/fewzan-abdulkerim-7b8204299"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-slate-400 hover:text-[#06b6d4] transition-colors duration-150"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                linkedin.com/in/fewzan-abdulkerim-7b8204299
              </a>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
