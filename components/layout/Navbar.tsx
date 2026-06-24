"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mounted, setMounted] = useState(false);
  const { theme, resolvedTheme, setTheme } = useTheme();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace("#", ""));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.3 },
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleScroll = (href: string) => {
    const id = href.replace("#", "");
    scrollTo(id);
    setMobileMenuOpen(false);
  };

  const isDark = resolvedTheme === "dark";

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 h-16"
    >
      <motion.div
        className="absolute inset-0 border-b"
        animate={{
          borderColor: scrolled
            ? "var(--glass-border)"
            : "rgba(255,255,255,0)",
          backgroundColor: scrolled
            ? isDark
              ? "rgba(255,255,255,0.04)"
              : "rgba(255,255,255,0.7)"
            : "rgba(255,255,255,0)",
          backdropFilter: scrolled ? "blur(12px)" : "blur(0px)",
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      />

      <div className="relative z-10 flex items-center justify-between h-full px-6 max-w-6xl mx-auto">
        <button
          onClick={() => handleScroll("#hero")}
          className="flex items-center gap-0 cursor-pointer"
        >
          <span
            className="font-display font-bold text-xl tracking-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Fewzan
          </span>
          <span className="text-[#06b6d4] font-bold text-xl">.</span>
        </button>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const sectionId = link.href.replace("#", "");
            const isActive = activeSection === sectionId;
            return (
              <button
                key={link.href}
                onClick={() => handleScroll(link.href)}
                className="relative text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors duration-150 cursor-pointer"
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="activeDot"
                    className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#06b6d4]"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          {mounted && (
            <motion.button
              onClick={() => setTheme(isDark ? "light" : "dark")}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
              style={{
                background: isDark
                  ? "rgba(255,255,255,0.04)"
                  : "rgba(255,255,255,0.7)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: isDark
                  ? "1px solid rgba(255,255,255,0.08)"
                  : "1px solid rgba(0,0,0,0.08)",
              }}
            >
              {isDark ? (
                <Moon className="w-4 h-4 text-slate-300" />
              ) : (
                <Sun className="w-4 h-4 text-slate-600" />
              )}
            </motion.button>
          )}

          <button
            onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
            className="hidden md:flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 border transition-colors duration-150 group cursor-pointer"
            style={{
              background: "var(--glass-bg)",
              backdropFilter: "blur(12px)",
              borderColor: "var(--glass-border)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = resolvedTheme === "light"
                ? "rgba(0,0,0,0.16)"
                : "rgba(255,255,255,0.16)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--glass-border)";
            }}
          >
            <span className="text-xs text-slate-600 dark:text-slate-500 group-hover:text-slate-800 dark:group-hover:text-slate-300 transition-colors">
              Search
            </span>
            <div className="flex items-center gap-0.5">
              <kbd className="text-[10px] text-slate-500 dark:text-slate-600 font-mono rounded px-1 py-0.5 leading-none" style={{ background: "var(--kbd-bg)" }}>⌘</kbd>
              <kbd className="text-[10px] text-slate-500 dark:text-slate-600 font-mono rounded px-1 py-0.5 leading-none" style={{ background: "var(--kbd-bg)" }}>K</kbd>
            </div>
          </button>

          <button
                  onClick={() => handleScroll("#contact")}
            data-cursor-label="Hire Me"
            className="hidden md:inline-flex items-center rounded-full px-4 py-1.5 text-sm border border-[#06b6d4] text-[#06b6d4] bg-transparent hover:bg-[#06b6d4] dark:hover:text-white hover:text-slate-900 transition-all duration-200 cursor-pointer"
          >
            Hire Me
          </button>

          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden flex items-center justify-center w-9 h-9 text-slate-400 cursor-pointer"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 md:hidden"
          >
            <motion.div
              className="absolute inset-0 bg-black/50"
              onClick={() => setMobileMenuOpen(false)}
            />

            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-x-0 top-0 pb-8"
              style={{
                background: isDark ? "#0a0f1e" : "#f8fafc",
                borderBottom: isDark
                  ? "1px solid rgba(255,255,255,0.08)"
                  : "1px solid rgba(0,0,0,0.08)",
              }}
            >
              <div className="flex justify-end p-4">
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-9 h-9 flex items-center justify-center text-slate-400 cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col items-center gap-6">
                {NAV_LINKS.map((link, i) => (
                  <motion.button
                    key={link.href}
                    onClick={() => handleScroll(link.href)}
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="text-2xl font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors duration-150 cursor-pointer"
                  >
                    {link.label}
                  </motion.button>
                ))}
                <motion.button
            onClick={() => handleScroll("#contact")}
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: NAV_LINKS.length * 0.05 }}
                  className="mt-4 rounded-full px-6 py-2 text-base border border-[#06b6d4] text-[#06b6d4] bg-transparent hover:bg-[#06b6d4] hover:text-slate-900 transition-all duration-200 cursor-pointer"
                >
                  Hire Me
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
