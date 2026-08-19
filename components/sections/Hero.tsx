"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Sparkles,
  Terminal as TerminalIcon,
  CornerDownLeft,
  RotateCcw,
  Code2,
  Cpu,
  Layers,
  ArrowRight,
  Shield,
  Zap,
  Folder,
  FileText,
  ExternalLink,
  Download,
  CheckCircle2,
} from "lucide-react";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import Canvas3DHero from "@/components/ui/Canvas3DHero";
import Magnetic from "@/components/ui/Magnetic";
import SpotlightCard from "@/components/ui/SpotlightCard";

type OutputLine = {
  id: string;
  type: "input" | "output" | "system" | "error" | "success";
  text?: string;
  elements?: React.ReactNode;
};

const HELP_COMMANDS = [
  { cmd: "whoami", desc: "Engineering background & philosophy" },
  { cmd: "skills", desc: "Technical competencies & active stack" },
  { cmd: "projects", desc: "Interactive showcase of built systems" },
  { cmd: "ls", desc: "List virtual file system directories" },
  { cmd: "cat <file>", desc: "Read file contents (e.g. 'cat resume.pdf')" },
  { cmd: "cd <sec>", desc: "Navigate sections (e.g. 'cd projects')" },
  { cmd: "rust", desc: "Nebula PoW blockchain architecture" },
  { cmd: "neofetch", desc: "System specifications & dev environment" },
  { cmd: "experience", desc: "Startup leadership & career timeline" },
  { cmd: "contact", desc: "Direct email, GitHub & LinkedIn links" },
  { cmd: "matrix", desc: "Simulate matrix data stream" },
  { cmd: "uptime", desc: "Display production engineering uptime" },
  { cmd: "resume", desc: "Download full engineering CV" },
  { cmd: "clear", desc: "Clear the terminal console buffer" },
];

const VIRTUAL_FILES: Record<string, string> = {
  "about.md": "# Fewzan Abdulkerim\nSenior Full-Stack & Systems Engineer based in Addis Ababa, Ethiopia.\nCo-founder & Technical Lead at AllCan.",
  "projects.json": "[\n  { \"id\": \"alferid\", \"title\": \"AlFerid Quran Engine\" },\n  { \"id\": \"nebula\", \"title\": \"Nebula Rust Blockchain\" },\n  { \"id\": \"eduos\", \"title\": \"EduOS .NET 10 Multi-Tenant\" },\n  { \"id\": \"allcan\", \"title\": \"AllCan Platform Core\" }\n]",
  "architecture.rs": "// Nebula Blockchain PoW Engine\npub struct Block {\n    pub index: u64,\n    pub previous_hash: String,\n    pub timestamp: u64,\n    pub transactions: Vec<Tx>,\n    pub nonce: u64,\n}",
  "experience.log": "[2023-Present] Co-Founder & Tech Lead @ AllCan\n[2022-Present] Freelance Full-Stack Engineer\n[2020-2024] BSc Computer Science @ Addis Ababa University",
  "resume.pdf": "Fewzan_Abdulkerim_Resume_2026.pdf [Ready for download]",
  "contact.sh": "mailto:fewzfewzan@gmail.com\ngithub:https://github.com/fewzfewz\nlinkedin:https://linkedin.com/in/fewzan-abdulkerim-7b8204299",
};

export default function Hero() {
  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState<OutputLine[]>([
    {
      id: "init-1",
      type: "system",
      text: "⚡ Fewzan Dev Environment v2.6.0 [x86_64-linux]",
    },
    {
      id: "init-2",
      type: "system",
      text: "Type 'help' or 'ls' to explore commands, or click any prompt pill below.",
    },
  ]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyPointer, setHistoryPointer] = useState<number>(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalLogRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();

  // Keep terminal scroll strictly inside container without scrolling window
  useEffect(() => {
    if (terminalLogRef.current) {
      terminalLogRef.current.scrollTop = terminalLogRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    // Record in history for up/down navigation
    setCommandHistory((prev) => [...prev, rawCommand]);
    setHistoryPointer(-1);

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);
    const argStr = args.join(" ").toLowerCase();

    const newEntries: OutputLine[] = [
      {
        id: `${Date.now()}-input`,
        type: "input",
        text: `$ ${rawCommand}`,
      },
    ];

    switch (cmd) {
      case "help":
      case "man":
      case "?":
        newEntries.push({
          id: `${Date.now()}-help`,
          type: "output",
          elements: (
            <div className="space-y-1.5 my-1 font-mono text-xs">
              <div className="text-cyan-400 font-semibold mb-1">Available System Commands:</div>
              <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
                {HELP_COMMANDS.map((c) => (
                  <div key={c.cmd} className="grid grid-cols-3 gap-2 py-0.5">
                    <button
                      onClick={() => executeCommand(c.cmd.split(" ")[0])}
                      className="text-emerald-400 font-bold col-span-1 text-left hover:underline cursor-pointer"
                    >
                      {c.cmd}
                    </button>
                    <span className="text-slate-400 col-span-2 text-[11px]">{c.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          ),
        });
        break;

      case "whoami":
      case "about":
      case "bio":
        newEntries.push({
          id: `${Date.now()}-whoami`,
          type: "output",
          elements: (
            <div className="space-y-1.5 my-1 font-mono text-xs text-slate-300">
              <p className="text-cyan-300 font-bold text-sm">Fewzan Abdulkerim</p>
              <p className="text-slate-300">
                Full-Stack Engineer & Blockchain Architect based in Addis Ababa, Ethiopia.
              </p>
              <div className="pt-1 text-slate-400 space-y-0.5 text-[11px]">
                <div>• Co-founder & Tech Lead @ AllCan (multi-role startup platform)</div>
                <div>• Engineered Nebula: a PoW blockchain from scratch in Rust</div>
                <div>• Architecting EduOS: .NET 10 Multi-Tenant School OS with Postgres RLS</div>
              </div>
            </div>
          ),
        });
        break;

      case "skills":
      case "stack":
      case "tech":
        newEntries.push({
          id: `${Date.now()}-skills`,
          type: "output",
          elements: (
            <div className="space-y-1.5 my-1 font-mono text-xs text-slate-300">
              <div><span className="text-violet-400 font-bold">Languages:</span> Rust, TypeScript, C#, SQL, Go, Python</div>
              <div><span className="text-cyan-400 font-bold">Backend:</span> NestJS, ASP.NET Core 10, Express, PostgreSQL, Prisma, Redis</div>
              <div><span className="text-emerald-400 font-bold">Frontend:</span> Next.js 16 (App Router), React 19, Tailwind CSS v4, Framer Motion</div>
              <div><span className="text-amber-400 font-bold">Systems & DevOps:</span> P2P Protocols, Docker, Linux, CI/CD, Nginx, UTXO</div>
            </div>
          ),
        });
        break;

      case "ls":
      case "dir":
        newEntries.push({
          id: `${Date.now()}-ls`,
          type: "output",
          elements: (
            <div className="space-y-1 my-1 font-mono text-xs">
              <div className="text-slate-400 mb-1 text-[11px]">Directory listing: ~/fewzan/portfolio</div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                <button onClick={() => executeCommand("cat about.md")} className="flex items-center gap-1.5 text-cyan-400 hover:underline text-left">
                  <FileText className="h-3 w-3" /> about.md
                </button>
                <button onClick={() => executeCommand("cat projects.json")} className="flex items-center gap-1.5 text-emerald-400 hover:underline text-left">
                  <FileText className="h-3 w-3" /> projects.json
                </button>
                <button onClick={() => executeCommand("cat architecture.rs")} className="flex items-center gap-1.5 text-violet-400 hover:underline text-left">
                  <FileText className="h-3 w-3" /> architecture.rs
                </button>
                <button onClick={() => executeCommand("cat experience.log")} className="flex items-center gap-1.5 text-amber-400 hover:underline text-left">
                  <FileText className="h-3 w-3" /> experience.log
                </button>
                <button onClick={() => executeCommand("resume")} className="flex items-center gap-1.5 text-pink-400 hover:underline text-left">
                  <Download className="h-3 w-3" /> resume.pdf
                </button>
                <button onClick={() => executeCommand("cat contact.sh")} className="flex items-center gap-1.5 text-blue-400 hover:underline text-left">
                  <FileText className="h-3 w-3" /> contact.sh
                </button>
              </div>
              <div className="text-[10px] text-slate-500 mt-1">Hint: Type &apos;cat &lt;filename&gt;&apos; to read file contents</div>
            </div>
          ),
        });
        break;

      case "cat":
      case "read":
      case "view":
      case "open":
        if (!argStr) {
          newEntries.push({
            id: `${Date.now()}-cat-empty`,
            type: "error",
            text: "Usage: cat <filename> (e.g. 'cat about.md', 'cat architecture.rs', 'cat resume.pdf')",
          });
        } else if (VIRTUAL_FILES[argStr]) {
          newEntries.push({
            id: `${Date.now()}-cat-content`,
            type: "output",
            elements: (
              <div className="my-1 font-mono text-xs text-slate-300 whitespace-pre-wrap bg-black/40 p-2.5 rounded-xl border border-white/10">
                {VIRTUAL_FILES[argStr]}
              </div>
            ),
          });
        } else {
          newEntries.push({
            id: `${Date.now()}-cat-404`,
            type: "error",
            text: `File not found: '${argStr}'. Type 'ls' to see available files.`,
          });
        }
        break;

      case "cd":
        if (argStr === "projects" || argStr === "#projects") {
          scrollTo("projects");
          newEntries.push({
            id: `${Date.now()}-cd-proj`,
            type: "success",
            text: "Navigated to #projects section.",
          });
        } else if (argStr === "about" || argStr === "#about") {
          scrollTo("about");
          newEntries.push({
            id: `${Date.now()}-cd-about`,
            type: "success",
            text: "Navigated to #about section.",
          });
        } else if (argStr === "skills" || argStr === "#skills") {
          scrollTo("skills");
          newEntries.push({
            id: `${Date.now()}-cd-skills`,
            type: "success",
            text: "Navigated to #skills section.",
          });
        } else if (argStr === "experience" || argStr === "#experience") {
          scrollTo("experience");
          newEntries.push({
            id: `${Date.now()}-cd-exp`,
            type: "success",
            text: "Navigated to #experience section.",
          });
        } else if (argStr === "contact" || argStr === "#contact") {
          scrollTo("contact");
          newEntries.push({
            id: `${Date.now()}-cd-contact`,
            type: "success",
            text: "Navigated to #contact section.",
          });
        } else if (argStr === ".." || argStr === "~" || argStr === "/") {
          scrollTo("hero");
          newEntries.push({
            id: `${Date.now()}-cd-root`,
            type: "success",
            text: "Returned to root (~).",
          });
        } else {
          newEntries.push({
            id: `${Date.now()}-cd-err`,
            type: "error",
            text: `Directory '${argStr}' not found. Available targets: 'cd projects', 'cd about', 'cd skills', 'cd experience', 'cd contact', 'cd ~'`,
          });
        }
        break;

      case "pwd":
      case "cwd":
        newEntries.push({
          id: `${Date.now()}-pwd`,
          type: "output",
          text: "/home/fewzan/portfolio",
        });
        break;

      case "rust":
      case "blockchain":
      case "nebula":
        newEntries.push({
          id: `${Date.now()}-rust`,
          type: "output",
          elements: (
            <div className="space-y-1.5 my-1 font-mono text-xs text-slate-300">
              <div className="text-violet-400 font-bold">Nebula Blockchain Architecture (Rust)</div>
              <p className="text-slate-400 text-[11px]">
                A decentralized Proof-of-Work blockchain engine written from the ground up without external blockchain crates.
              </p>
              <div className="space-y-0.5 text-slate-300 text-[11px]">
                <div>✓ Custom SHA-256 target difficulty adjustment algorithm</div>
                <div>✓ P2P gossip peer discovery & asynchronous block propagation</div>
                <div>✓ UTXO-based transaction validation & double-spend prevention</div>
              </div>
            </div>
          ),
        });
        break;

      case "neofetch":
      case "fetch":
        newEntries.push({
          id: `${Date.now()}-neofetch`,
          type: "output",
          elements: (
            <div className="flex gap-4 items-center my-1 font-mono text-xs text-slate-300">
              <div className="text-cyan-400 font-bold text-xs select-none leading-none">
                <pre>{`  /\\
 /  \\
/ /\\ \\
\\ \\/ /
 \\  /
  \\/`}</pre>
              </div>
              <div className="space-y-0.5 text-[11px]">
                <div><span className="text-cyan-400 font-bold">fewzan</span>@<span className="text-violet-400 font-bold">portfolio</span></div>
                <div className="border-b border-white/10 my-0.5" />
                <div><span className="text-slate-500">OS:</span> Linux (Arch / Kali x86_64)</div>
                <div><span className="text-slate-500">Host:</span> Systems & Protocol Lab</div>
                <div><span className="text-slate-500">Kernel:</span> Rust 1.82 / Next.js 16</div>
                <div><span className="text-slate-500">Uptime:</span> 2+ Years in Production</div>
                <div><span className="text-slate-500">Shell:</span> fewz-sh v2.6.0</div>
              </div>
            </div>
          ),
        });
        break;

      case "projects":
      case "work":
        newEntries.push({
          id: `${Date.now()}-projects`,
          type: "output",
          elements: (
            <div className="space-y-1.5 my-1 font-mono text-xs text-slate-300">
              <div className="text-cyan-400 font-semibold">Featured Architectures:</div>
              <div className="flex items-center justify-between">
                <span className="text-emerald-400 font-bold">1. AlFerid</span>
                <span className="text-slate-400">Quran Learning & School Operations</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-violet-400 font-bold">2. Nebula</span>
                <span className="text-slate-400">Rust Proof-of-Work Blockchain Protocol</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-blue-400 font-bold">3. EduOS</span>
                <span className="text-slate-400">Multi-Tenant School Management (.NET 10)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-pink-400 font-bold">4. AllCan</span>
                <span className="text-slate-400">Enterprise NestJS Monorepo Core</span>
              </div>
              <button
                onClick={() => scrollTo("projects")}
                className="mt-2 text-cyan-400 underline cursor-pointer hover:text-cyan-300 text-[11px]"
              >
                → Jump to visual case studies
              </button>
            </div>
          ),
        });
        break;

      case "alferid":
      case "eduos":
      case "allcan":
        newEntries.push({
          id: `${Date.now()}-${cmd}`,
          type: "output",
          elements: (
            <div className="space-y-1 my-1 font-mono text-xs text-slate-300">
              <div className="text-cyan-400 font-bold uppercase">{cmd} Architecture</div>
              <p className="text-slate-300 text-[11px]">
                {cmd === "alferid"
                  ? "AlFerid: Trilingual Quran Education Platform with Telegram webhooks & Telebirr/Chapa payment rails."
                  : cmd === "eduos"
                    ? "EduOS: Multi-Tenant School Management Architecture in .NET 10 with dedicated PostgreSQL RLS."
                    : "AllCan: Monorepo Microservices & RBAC multi-role authentication backend in NestJS."}
              </p>
              <button
                onClick={() => scrollTo("projects")}
                className="text-cyan-400 underline hover:text-cyan-300 text-[11px] cursor-pointer"
              >
                → View full case study
              </button>
            </div>
          ),
        });
        break;

      case "experience":
      case "exp":
      case "history":
        newEntries.push({
          id: `${Date.now()}-exp`,
          type: "output",
          elements: (
            <div className="space-y-1 my-1 font-mono text-xs text-slate-300">
              <div><span className="text-cyan-400 font-bold">2023 — Present:</span> Co-Founder & Tech Lead @ AllCan</div>
              <div><span className="text-violet-400 font-bold">2022 — Present:</span> Freelance Full-Stack & Systems Engineer</div>
              <div><span className="text-emerald-400 font-bold">2020 — 2024:</span> BSc Computer Science @ Addis Ababa University</div>
            </div>
          ),
        });
        break;

      case "contact":
      case "email":
      case "socials":
        newEntries.push({
          id: `${Date.now()}-contact`,
          type: "output",
          elements: (
            <div className="space-y-1 my-1 font-mono text-xs text-slate-300">
              <div>📧 Email: <a href="mailto:fewzfewzan@gmail.com" className="text-cyan-400 underline">fewzfewzan@gmail.com</a></div>
              <div>🐙 GitHub: <a href="https://github.com/fewzfewz" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">github.com/fewzfewz</a></div>
              <div>💼 LinkedIn: <a href="https://linkedin.com/in/fewzan-abdulkerim-7b8204299" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">fewzan-abdulkerim</a></div>
            </div>
          ),
        });
        break;

      case "resume":
      case "cv":
      case "download":
        newEntries.push({
          id: `${Date.now()}-cv`,
          type: "output",
          elements: (
            <div className="space-y-1.5 my-1 font-mono text-xs text-slate-300">
              <div className="text-emerald-400 font-semibold">📄 Fewzan Abdulkerim — Full-Stack & Systems Resume</div>
              <p className="text-slate-400 text-[11px]">Click below to download the latest PDF:</p>
              <a
                href="/cv.pdf"
                download
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/30 text-xs"
              >
                <Download className="h-3 w-3" /> Download Resume (PDF)
              </a>
            </div>
          ),
        });
        break;

      case "matrix":
        newEntries.push({
          id: `${Date.now()}-matrix`,
          type: "output",
          elements: (
            <div className="my-1 font-mono text-[11px] text-emerald-400 bg-black/60 p-2 rounded-xl border border-emerald-500/30 leading-tight select-none">
              <div>01000110 01100101 01110111 01111010 01100001 01101110</div>
              <div>[SYSTEM BREACH PREVENTED: ZERO-TRUST MEMORY SAFETY SECURED]</div>
              <div className="text-cyan-400">Nebula Blockchain Consensus Engine: OPERATIONAL (PoW Hashrate: OK)</div>
            </div>
          ),
        });
        break;

      case "uptime":
        newEntries.push({
          id: `${Date.now()}-uptime`,
          type: "output",
          text: "System Uptime: 2 years, 4 months, 18 days (Zero critical downtime incidents)",
        });
        break;

      case "echo":
        newEntries.push({
          id: `${Date.now()}-echo`,
          type: "output",
          text: args.join(" "),
        });
        break;

      case "date":
      case "time":
        newEntries.push({
          id: `${Date.now()}-date`,
          type: "output",
          text: new Date().toUTCString(),
        });
        break;

      case "sudo":
        newEntries.push({
          id: `${Date.now()}-sudo`,
          type: "error",
          text: "User is not in the sudoers file. This incident will be reported to Fewzan! 😄",
        });
        break;

      case "git":
      case "github":
        newEntries.push({
          id: `${Date.now()}-github`,
          type: "output",
          elements: (
            <div className="my-1 font-mono text-xs text-slate-300">
              <span>View open-source repositories on </span>
              <a href="https://github.com/fewzfewz" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">
                github.com/fewzfewz
              </a>
            </div>
          ),
        });
        break;

      case "clear":
      case "cls":
        setHistory([]);
        setInputVal("");
        return;

      default:
        newEntries.push({
          id: `${Date.now()}-err`,
          type: "error",
          text: `Command not found: '${rawCommand}'. Type 'help' or 'ls' for valid commands.`,
        });
    }

    setHistory((prev) => [...prev, ...newEntries]);
    setInputVal("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      executeCommand(inputVal);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length === 0) return;
      const nextPtr = historyPointer === -1 ? commandHistory.length - 1 : Math.max(0, historyPointer - 1);
      setHistoryPointer(nextPtr);
      setInputVal(commandHistory[nextPtr] || "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyPointer === -1) return;
      const nextPtr = historyPointer + 1;
      if (nextPtr >= commandHistory.length) {
        setHistoryPointer(-1);
        setInputVal("");
      } else {
        setHistoryPointer(nextPtr);
        setInputVal(commandHistory[nextPtr] || "");
      }
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background pt-24 pb-16 px-4 md:px-8"
    >
      {/* 3D Interactive Canvas Backdrop */}
      <Canvas3DHero />

      {/* Grid Pattern overlay */}
      <div className="dot-grid pointer-events-none absolute inset-0 z-0 hidden dark:block opacity-35" />

      {/* Atmospheric lighting glows */}
      <div
        className="pointer-events-none absolute -top-40 -left-40 z-0 h-[650px] w-[650px] rounded-full blur-[160px] opacity-40 dark:opacity-20"
        style={{ background: "radial-gradient(circle, rgba(6,182,212,0.4) 0%, transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-40 -right-40 z-0 h-[600px] w-[600px] rounded-full blur-[160px] opacity-40 dark:opacity-20"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.4) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col lg:grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Heading & Value Proposition (Slides in from Left) */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6"
        >
          {/* Availability Badge */}
          <Magnetic strength={0.2}>
            <div
              className="inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-cyan-500/50"
              style={{
                background: "var(--glass-bg)",
                borderColor: "var(--glass-border)",
              }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300 font-sans tracking-wide">
                Available for remote roles & protocol contracts
              </span>
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            </div>
          </Magnetic>

          {/* Main Hero Title */}
          <div className="space-y-2">
            <span className="font-mono text-xs font-semibold tracking-widest text-cyan-400 uppercase">
              Systems Architect & Full-Stack Engineer
            </span>
            <h1
              className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Engineering{" "}
              <span className="inline-block bg-gradient-to-r from-cyan-400 via-teal-300 to-cyan-500 bg-clip-text text-transparent">
                resilient
              </span>{" "}
              systems &{" "}
              <span className="inline-block bg-gradient-to-r from-violet-400 via-purple-300 to-indigo-400 bg-clip-text text-transparent">
                protocols
              </span>
              .
            </h1>
          </div>

          {/* Bio paragraph */}
          <p className="font-sans text-base md:text-lg text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
            I specialize in mission-critical backend architecture (.NET 10, NestJS), zero-dependency Rust blockchain protocols, and responsive Next.js applications that scale effortlessly.
          </p>

          {/* Quick Metrics Bar (Staggered from Bottom) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-3 gap-3 w-full max-w-md pt-1"
          >
            <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-slate-950/60 p-3 backdrop-blur-md transition-transform duration-200 hover:-translate-y-1 shadow-sm dark:shadow-md">
              <div className="font-display text-lg font-bold text-cyan-600 dark:text-cyan-400" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>2+ Yrs</div>
              <div className="text-[11px] font-sans text-slate-600 dark:text-slate-400">Engineering Exp</div>
            </div>
            <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-slate-950/60 p-3 backdrop-blur-md transition-transform duration-200 hover:-translate-y-1 shadow-sm dark:shadow-md">
              <div className="font-display text-lg font-bold text-violet-600 dark:text-violet-400" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>10+</div>
              <div className="text-[11px] font-sans text-slate-600 dark:text-slate-400">Shipped Apps</div>
            </div>
            <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-slate-950/60 p-3 backdrop-blur-md transition-transform duration-200 hover:-translate-y-1 shadow-sm dark:shadow-md">
              <div className="font-display text-lg font-bold text-emerald-600 dark:text-emerald-400" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>100%</div>
              <div className="text-[11px] font-sans text-slate-600 dark:text-slate-400">Type-Safe & RLS</div>
            </div>
          </motion.div>

          {/* Magnetic CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-row items-center gap-4 flex-wrap justify-center lg:justify-start pt-3"
          >
            <Magnetic strength={0.3}>
              <motion.button
                onClick={() => scrollTo("projects")}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                data-cursor-label="View Projects"
                className="cursor-pointer rounded-full bg-gradient-to-r from-cyan-400 to-cyan-500 px-7 py-3.5 text-xs font-mono font-semibold text-[#0a0f1e] shadow-lg shadow-cyan-500/25 transition-all duration-200 hover:shadow-cyan-500/40 hover:brightness-110"
              >
                View Case Studies
              </motion.button>
            </Magnetic>

            <Magnetic strength={0.3}>
              <a
                href="/cv.pdf"
                download
                data-cursor-label="Download Resume"
                className="cursor-pointer rounded-full border border-slate-300 dark:border-white/15 px-7 py-3.5 text-xs font-mono font-medium text-slate-700 dark:text-slate-300 bg-white/80 dark:bg-white/5 transition-all duration-200 hover:border-cyan-500 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-cyan-50 dark:hover:bg-cyan-500/10 backdrop-blur-md shadow-sm"
              >
                Download Resume
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* Right Column: Interactive CLI Terminal (Slides in from Right) */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 w-full max-w-lg"
        >
          <SpotlightCard
            spotlightColor="rgba(6, 182, 212, 0.2)"
            className="rounded-3xl border border-slate-300/80 dark:border-white/15 bg-slate-950/90 dark:bg-slate-950/85 backdrop-blur-2xl shadow-2xl overflow-hidden flex flex-col h-[460px]"
          >
            {/* Terminal Window Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 bg-black/50 select-none">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57] inline-block" />
                <span className="h-3 w-3 rounded-full bg-[#ffbd2e] inline-block" />
                <span className="h-3 w-3 rounded-full bg-[#28c840] inline-block" />
                <span className="ml-2 text-xs text-slate-400 font-mono flex items-center gap-1.5">
                  <TerminalIcon className="h-3.5 w-3.5 text-cyan-400" /> fewzan@archlinux:~
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  ONLINE
                </span>
                <button
                  onClick={() => executeCommand("clear")}
                  title="Clear Terminal (or type 'clear')"
                  className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Quick Interactive Prompt Pills */}
            <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/5 bg-white/[0.02] overflow-x-auto text-[11px] font-mono scrollbar-none">
              <span className="text-slate-500 text-[10px] uppercase font-bold shrink-0">Try:</span>
              {["whoami", "skills", "projects", "ls", "rust", "neofetch", "matrix", "help"].map((c) => (
                <button
                  key={c}
                  onClick={() => executeCommand(c)}
                  className="px-2 py-0.5 rounded-full bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 transition-colors shrink-0 cursor-pointer text-[11px]"
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Terminal Log Area (Scrollable internally with custom scrollbar) */}
            <div
              ref={terminalLogRef}
              onClick={() => inputRef.current?.focus()}
              className="flex-1 p-4 font-mono text-xs space-y-2.5 overflow-y-auto cursor-text text-left scrollbar-thin scrollbar-thumb-cyan-500/20 hover:scrollbar-thumb-cyan-500/40 scrollbar-track-transparent"
              style={{ minHeight: 0 }}
            >
              {history.map((item) => (
                <div key={item.id} className="leading-relaxed break-words">
                  {item.type === "system" && (
                    <div className="text-slate-400 font-sans text-xs">{item.text}</div>
                  )}
                  {item.type === "input" && (
                    <div className="text-cyan-400 font-bold flex items-center gap-1.5">
                      <span>{item.text}</span>
                    </div>
                  )}
                  {item.type === "output" && (
                    <div className="text-slate-200 pl-3 border-l-2 border-cyan-500/40 leading-relaxed">
                      {item.elements || item.text}
                    </div>
                  )}
                  {item.type === "success" && (
                    <div className="text-emerald-400 pl-3 border-l-2 border-emerald-500/40 flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                      <span>{item.text}</span>
                    </div>
                  )}
                  {item.type === "error" && (
                    <div className="text-rose-400 pl-3 border-l-2 border-rose-500/40">
                      {item.text}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Live Command Input Prompt */}
            <div
              onClick={() => inputRef.current?.focus()}
              className="border-t border-white/10 px-4 py-2.5 bg-black/60 flex items-center gap-2"
            >
              <span className="text-emerald-400 font-mono font-bold text-xs shrink-0">fewzan@dev:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type command ('help', 'ls', 'whoami')..."
                className="flex-1 bg-transparent text-xs font-mono text-cyan-200 placeholder:text-slate-600 outline-none border-none"
              />
              <button
                onClick={() => executeCommand(inputVal)}
                className="p-1.5 rounded bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 transition-colors cursor-pointer"
                title="Execute Command"
              >
                <CornerDownLeft className="h-3.5 w-3.5" />
              </button>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>

      {/* Scroll to explore cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="mt-12 flex flex-col items-center gap-1 cursor-pointer z-10"
        onClick={() => scrollTo("about")}
      >
        <span className="text-[11px] text-slate-500 font-mono tracking-widest uppercase">
          scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        >
          <ChevronDown className="h-4 w-4 text-cyan-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}




