"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useTheme } from "next-themes";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  SearchX,
  Check,
  CornerDownLeft,
  Home,
  User,
  FolderOpen,
  Code2,
  Briefcase,
  Mail,
  AtSign,
  Download,
  Copy,
  Moon,
  Sun,
  Layers,
  Sparkles,
} from "lucide-react";
import { projects } from "@/lib/data";

type Command = {
  id: string;
  label: string;
  description?: string;
  icon: string;
  category: "navigate" | "projects" | "social" | "actions" | "theme";
  action: "scroll" | "route" | "link" | "download" | "theme" | "copy";
  value: string;
  shortcut?: string;
};

const baseCommands: Command[] = [
  { id: "nav-home", label: "Go to Home", description: "Back to the top", icon: "Home", category: "navigate", action: "scroll", value: "hero", shortcut: "H" },
  { id: "nav-about", label: "About Me", description: "Learn about my background & systems approach", icon: "User", category: "navigate", action: "scroll", value: "about", shortcut: "A" },
  { id: "nav-projects", label: "View All Projects", description: "See the full portfolio showcase", icon: "FolderOpen", category: "navigate", action: "scroll", value: "projects", shortcut: "P" },
  { id: "nav-skills", label: "My Tech Stack & Skills", description: "Backend, Blockchain, Frontend & DevOps", icon: "Code2", category: "navigate", action: "scroll", value: "skills", shortcut: "S" },
  { id: "nav-experience", label: "Experience & Timeline", description: "Career history, startup lead & education", icon: "Briefcase", category: "navigate", action: "scroll", value: "experience", shortcut: "E" },
  { id: "nav-contact", label: "Contact & Hire Me", description: "Get in touch for roles & collaborations", icon: "Mail", category: "navigate", action: "scroll", value: "contact", shortcut: "C" },
  { id: "social-github", label: "GitHub Profile", description: "github.com/fewzfewz", icon: "Github", category: "social", action: "link", value: "https://github.com/fewzfewz" },
  { id: "social-linkedin", label: "LinkedIn Profile", description: "linkedin.com/in/fewzan-abdulkerim-7b8204299", icon: "Linkedin", category: "social", action: "link", value: "https://linkedin.com/in/fewzan-abdulkerim-7b8204299" },
  { id: "social-email", label: "Send Email", description: "fewzfewzan@gmail.com", icon: "AtSign", category: "social", action: "link", value: "mailto:fewzfewzan@gmail.com" },
  { id: "action-cv", label: "Download CV", description: "Get my resume as PDF", icon: "Download", category: "actions", action: "download", value: "/cv.pdf" },
  { id: "action-copy-email", label: "Copy Email Address", description: "Copy to clipboard", icon: "Copy", category: "actions", action: "copy", value: "fewzfewzan@gmail.com" },
  { id: "theme-dark", label: "Switch to Dark Mode", description: "Dark navy theme", icon: "Moon", category: "theme", action: "theme", value: "dark" },
  { id: "theme-light", label: "Switch to Light Mode", description: "Light clean theme", icon: "Sun", category: "theme", action: "theme", value: "light" },
];

const projectCommands: Command[] = projects.map((p) => ({
  id: `project-${p.id}`,
  label: p.title,
  description: `${p.role.split("—")[0]} · ${p.tech.slice(0, 3).join(", ")}`,
  icon: "Layers",
  category: "projects",
  action: "route",
  value: `/projects/${p.id}`,
}));

const commands: Command[] = [...projectCommands, ...baseCommands];

const categoryLabels: Record<string, string> = {
  projects: "Project Case Studies",
  navigate: "Page Navigation",
  social: "Social & Contact",
  actions: "Actions",
  theme: "Appearance",
};

const iconComponents: Record<string, React.ReactNode> = {
  Home: <Home className="w-4 h-4" />,
  User: <User className="w-4 h-4" />,
  FolderOpen: <FolderOpen className="w-4 h-4" />,
  Code2: <Code2 className="w-4 h-4" />,
  Briefcase: <Briefcase className="w-4 h-4" />,
  Mail: <Mail className="w-4 h-4" />,
  Layers: <Layers className="w-4 h-4" />,
  Github: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12 24 5.37 18.63 0 12 0z" />
    </svg>
  ),
  Linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  AtSign: <AtSign className="w-4 h-4" />,
  Download: <Download className="w-4 h-4" />,
  Copy: <Copy className="w-4 h-4" />,
  Moon: <Moon className="w-4 h-4" />,
  Sun: <Sun className="w-4 h-4" />,
};

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const { setTheme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();

  const open = useCallback(() => {
    setIsOpen(true);
    setQuery("");
    setSelectedIndex(0);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setQuery("");
    setSelectedIndex(0);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        isOpen ? close() : open();
      }
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, open, close]);

  useEffect(() => {
    const handleOpen = () => open();
    window.addEventListener("open-command-palette", handleOpen);
    return () => window.removeEventListener("open-command-palette", handleOpen);
  }, [open]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const filteredCommands = query.trim() === ""
    ? commands
    : commands.filter(
        (cmd) =>
          cmd.label.toLowerCase().includes(query.toLowerCase()) ||
          cmd.description?.toLowerCase().includes(query.toLowerCase()) ||
          cmd.category.toLowerCase().includes(query.toLowerCase()),
      );

  const grouped = filteredCommands.reduce(
    (acc, cmd) => {
      if (!acc[cmd.category]) acc[cmd.category] = [];
      acc[cmd.category].push(cmd);
      return acc;
    },
    {} as Record<string, Command[]>,
  );

  const flatFiltered = filteredCommands;

  const executeCommand = (cmd: Command) => {
    switch (cmd.action) {
      case "route":
        close();
        router.push(cmd.value);
        break;
      case "scroll":
        close();
        if (pathname !== "/") {
          router.push(`/#${cmd.value}`);
        } else {
          setTimeout(() => {
            const el = document.getElementById(cmd.value);
            if (el) {
              const top = el.getBoundingClientRect().top + window.scrollY - 72;
              window.scrollTo({ top, behavior: "smooth" });
            }
          }, 150);
        }
        break;
      case "link":
        close();
        window.open(cmd.value, "_blank", "noopener,noreferrer");
        break;
      case "download":
        close();
        const a = document.createElement("a");
        a.href = cmd.value;
        a.download = "";
        a.click();
        break;
      case "theme":
        setTheme(cmd.value);
        close();
        break;
      case "copy":
        navigator.clipboard.writeText(cmd.value);
        setCopiedId(cmd.id);
        setTimeout(() => {
          setCopiedId(null);
          close();
        }, 1200);
        break;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, flatFiltered.length - 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, 0));
    }
    if (e.key === "Enter") {
      e.preventDefault();
      if (flatFiltered[selectedIndex]) {
        executeCommand(flatFiltered[selectedIndex]);
      }
    }
  };


  useEffect(() => setSelectedIndex(0), [query]);

  useEffect(() => {
    const selectedEl = listRef.current?.querySelector("[data-selected='true']");
    selectedEl?.scrollIntoView({ block: "nearest" });
  }, [selectedIndex]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={close}
            className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="fixed top-[15vh] left-1/2 z-[201] -translate-x-1/2 w-full max-w-lg px-4"
          >
            <div
              className="rounded-2xl overflow-hidden border shadow-2xl shadow-black/50"
              style={{
                background: "var(--glass-bg)",
                backdropFilter: "blur(12px)",
                borderColor: "rgba(255,255,255,0.12)",
              }}
            >
              <div
                className="flex items-center gap-3 px-4 py-3.5 border-b"
                style={{ borderColor: "var(--glass-border)" }}
              >
                <Search className="w-4 h-4 text-slate-600 dark:text-slate-500 flex-shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Search commands..."
                  className="flex-1 bg-transparent text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-600 outline-none border-none"
                />
                <kbd
                  className="rounded-md px-1.5 py-0.5 text-xs text-slate-600 dark:text-slate-500 font-mono flex-shrink-0"
                  style={{
                    background: "var(--glass-bg)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid var(--glass-border)",
                  }}
                >
                  ESC
                </kbd>
              </div>

              <div
                ref={listRef}
                className="command-palette-list max-h-[380px] overflow-y-auto overscroll-contain py-2"
              >
                {Object.keys(grouped).length === 0 ? (
                  <div className="py-12 text-center">
                    <SearchX className="w-8 h-8 text-slate-600 mx-auto mb-3" />
                    <p className="text-sm text-slate-600 dark:text-slate-500">
                      No commands found for &ldquo;{query}&rdquo;
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-600 mt-1">
                      Try searching &ldquo;projects&rdquo;, &ldquo;contact&rdquo;, or &ldquo;github&rdquo;
                    </p>
                  </div>
                ) : (
                  Object.entries(grouped).map(([category, cmds]) => (
                    <div key={category} className="mb-1">
                      <div className="px-4 py-1.5">
                        <span className="text-xs font-semibold tracking-widest uppercase text-slate-500 dark:text-slate-600 font-sans">
                          {categoryLabels[category]}
                        </span>
                      </div>
                      {cmds.map((cmd) => {
                        const globalIndex = flatFiltered.indexOf(cmd);
                        const isSelected = globalIndex === selectedIndex;
                        const isCopied = copiedId === cmd.id;

                        return (
                          <motion.div
                            key={cmd.id}
                            data-selected={isSelected}
                            onClick={() => executeCommand(cmd)}
                            onMouseEnter={() => setSelectedIndex(globalIndex)}
                            whileTap={{ scale: 0.98 }}
                            className="flex items-center gap-3 mx-2 px-3 py-2.5 rounded-xl cursor-pointer transition-colors duration-100 border"
                            style={{
                              background: isSelected ? "var(--cmd-selected-bg)" : "transparent",
                              borderColor: isSelected ? "var(--cmd-selected-border)" : "transparent",
                            }}
                          >
                            <div
                              className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center transition-colors duration-100"
                              style={{
                                background: isSelected ? "rgba(6,182,212,0.15)" : "var(--cmd-icon-bg)",
                                color: isSelected ? "#06b6d4" : "#64748b",
                              }}
                            >
                              {isCopied ? (
                                <Check className="w-4 h-4 text-emerald-400" />
                              ) : (
                                iconComponents[cmd.icon] || null
                              )}
                            </div>

                            <div className="flex-1 min-w-0">
                              <p
                                className="text-sm font-medium truncate transition-colors duration-100"
                                style={{
                                  color: isSelected
                                    ? "#f1f5f9"
                                    : "#94a3b8",
                                }}
                              >
                                {isCopied ? "Copied!" : cmd.label}
                              </p>
                              {cmd.description && (
                                <p className="text-xs text-slate-500 dark:text-slate-600 truncate mt-0.5">
                                  {cmd.description}
                                </p>
                              )}
                            </div>

                            {cmd.shortcut && isSelected && (
                              <motion.kbd
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="rounded-md px-1.5 py-0.5 text-xs text-slate-600 dark:text-slate-500 font-mono flex-shrink-0"
                                style={{
                                  background: "var(--glass-bg)",
                                  backdropFilter: "blur(12px)",
                                  border: "1px solid var(--glass-border)",
                                }}
                              >
                                {cmd.shortcut}
                              </motion.kbd>
                            )}

                            {isSelected && !cmd.shortcut && (
                              <motion.div
                                initial={{ opacity: 0, x: -4 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="flex-shrink-0"
                              >
                                <CornerDownLeft className="w-3.5 h-3.5 text-slate-600 dark:text-slate-500" />
                              </motion.div>
                            )}
                          </motion.div>
                        );
                      })}
                    </div>
                  ))
                )}
              </div>

              <div
                className="border-t px-4 py-2.5 flex items-center gap-4"
                style={{ borderColor: "rgba(255,255,255,0.06)" }}
              >
                <div className="flex items-center gap-1.5">
                  <kbd
                    className="rounded px-1 py-0.5 text-[10px] text-slate-500 dark:text-slate-600 font-mono"
                    style={{
                      background: "var(--glass-bg)",
                      backdropFilter: "blur(12px)",
                      border: "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    ↑↓
                  </kbd>
                  <span className="text-[10px] text-slate-500 dark:text-slate-600">navigate</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <kbd
                    className="rounded px-1 py-0.5 text-[10px] text-slate-500 dark:text-slate-600 font-mono"
                    style={{
                      background: "var(--glass-bg)",
                      backdropFilter: "blur(12px)",
                      border: "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    ↵
                  </kbd>
                  <span className="text-[10px] text-slate-500 dark:text-slate-600">select</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <kbd
                    className="rounded px-1 py-0.5 text-[10px] text-slate-500 dark:text-slate-600 font-mono"
                    style={{
                      background: "var(--glass-bg)",
                      backdropFilter: "blur(12px)",
                      border: "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    esc
                  </kbd>
                  <span className="text-[10px] text-slate-500 dark:text-slate-600">close</span>
                </div>
                <div className="ml-auto text-[10px] text-slate-600 dark:text-slate-700">
                  {flatFiltered.length} commands
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
