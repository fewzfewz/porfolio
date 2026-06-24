"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

const TYPEWRITER_STRINGS = [
  "Co-founded AllCan startup",
  "Built Nebula — a Rust blockchain from scratch",
  "Architecting multi-tenant school systems",
  "Shipping backends that don't break at 3am",
];

function useTypewriter(strings: string[]) {
  const [displayed, setDisplayed] = useState("");
  const [stringIndex, setStringIndex] = useState(0);
  const [phase, setPhase] = useState<"typing" | "pause" | "deleting">("typing");

  useEffect(() => {
    const current = strings[stringIndex];
    if (phase === "typing") {
      if (displayed.length < current.length) {
        const timeout = setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length + 1));
        }, 50);
        return () => clearTimeout(timeout);
      }
      setPhase("pause");
    } else if (phase === "pause") {
      const timeout = setTimeout(() => setPhase("deleting"), 2000);
      return () => clearTimeout(timeout);
    } else {
      if (displayed.length > 0) {
        const timeout = setTimeout(() => {
          setDisplayed(displayed.slice(0, -1));
        }, 30);
        return () => clearTimeout(timeout);
      }
      setStringIndex((i) => (i + 1) % strings.length);
      setPhase("typing");
    }
  }, [phase, displayed, stringIndex, strings]);

  return displayed;
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 15 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut" as const, delay },
});

export default function Hero() {
  const typedText = useTypewriter(TYPEWRITER_STRINGS);
  const [cursorVisible, setCursorVisible] = useState(true);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const blink = setInterval(() => setCursorVisible((v) => !v), 500);
    return () => clearInterval(blink);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background"
    >
      <div className="dot-grid pointer-events-none absolute inset-0 z-0 hidden dark:block" />

      <div
        className="pointer-events-none absolute -top-40 -left-40 z-0 h-[600px] w-[600px] rounded-full blur-3xl"
        style={{ background: "rgba(6,182,212,0.12)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-40 -right-40 z-0 h-[500px] w-[500px] rounded-full blur-3xl"
        style={{ background: "rgba(139,92,246,0.12)" }}
      />

      <div className="relative z-10 flex flex-col items-center px-4 w-full max-w-3xl mx-auto">
        <motion.div {...fadeUp(0.1)}>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-1.5"
            style={{
              background: "var(--glass-bg)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
            }}
          >
            <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-slate-500 dark:text-slate-400 font-sans">
              Available for remote opportunities
            </span>
          </div>
        </motion.div>

        <motion.h1
          {...fadeUp(0.2)}
          className="mt-6 text-center font-display text-5xl font-bold tracking-tight text-slate-900 dark:text-white md:text-7xl"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Fewzan<span className="block">Abdulkerim</span>
        </motion.h1>

        <motion.p
          {...fadeUp(0.3)}
          className="mt-4 text-center font-sans text-base text-slate-500 dark:text-slate-400 md:text-lg"
        >
          Full-Stack Engineer{" "}
          <span className="text-[#06b6d4]">·</span> Blockchain Developer{" "}
          <span className="text-[#06b6d4]">·</span> Systems Thinker
        </motion.p>

        <motion.div
          {...fadeUp(0.4)}
          className="mt-8 w-full max-w-lg"
        >
          <div className="rounded-xl overflow-hidden"
            style={{
              background: "var(--glass-bg)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: "1px solid var(--glass-border)",
            }}
          >
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
              <span className="h-3 w-3 rounded-full" style={{ background: "#ff5f57" }} />
              <span className="h-3 w-3 rounded-full" style={{ background: "#ffbd2e" }} />
              <span className="h-3 w-3 rounded-full" style={{ background: "#28c840" }} />
              <span className="ml-2 text-xs text-slate-500 font-sans">
                fewzan@portfolio ~
              </span>
            </div>

            <div className="space-y-1.5 px-4 py-3 font-mono text-sm">
              <div>
                <span className="text-cyan-400">$</span>{" "}
                <span className="text-slate-500 dark:text-slate-400">whoami</span>
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.3 }}
                className="text-slate-800 dark:text-slate-100"
              >
                {">"} Fewzan — building things that scale
              </motion.div>
              <div className="flex items-center">
                <span className="text-cyan-400">$</span>
                <span className="ml-2 text-slate-500 dark:text-slate-400">cat</span>
                <span className="ml-2 text-slate-800 dark:text-slate-100">
                  {typedText}
                </span>
                <span
                  className={`ml-0.5 inline-block h-4 w-2 bg-[#06b6d4] ${cursorVisible ? "opacity-100" : "opacity-0"}`}
                />
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          {...fadeUp(0.5)}
          className="mt-8 flex flex-row items-center gap-4"
        >
          <motion.button
            onClick={() => scrollTo("projects")}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-cursor-label="View My Work"
            className="cursor-pointer rounded-full bg-[#06b6d4] px-6 py-3 text-sm font-semibold text-[#0a0f1e] transition-[filter] hover:brightness-110"
          >
            View My Work
          </motion.button>
          <a
            href="/cv.pdf"
            download
            data-cursor-label="Download CV"
            className="cursor-pointer rounded-full border px-6 py-3 text-sm font-medium text-slate-600 dark:text-slate-300 transition-colors duration-200 hover:border-white hover:text-white"
            style={{ borderColor: "rgba(255,255,255,0.15)" }}
          >
            Download CV
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 flex flex-col items-center gap-1"
      >
        <span className="text-xs text-slate-600 font-sans">scroll to explore</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown className="h-4 w-4 text-slate-600" />
        </motion.div>
      </motion.div>
    </section>
  );
}
