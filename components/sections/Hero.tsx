"use client";

import { useRef, useState } from "react";
import { ArrowRight, CornerDownLeft, Download, GitBranch, Terminal } from "lucide-react";
import { motion } from "framer-motion";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

type Line = { id: number; kind: "command" | "output" | "error"; text: string };
const COMMANDS = ["help", "about", "projects", "skills", "contact"];
const INTRO: Line[] = [
  { id: 0, kind: "command", text: "$ whoami" },
  { id: 1, kind: "output", text: "Fewzan Abdulkerim · full-stack engineer" },
  { id: 2, kind: "command", text: "$ ls projects" },
  { id: 3, kind: "output", text: "eduos/  nebula/  alferid/  allcan/" },
  { id: 4, kind: "output", text: "Type help or choose a command below." },
];

export default function Hero() {
  const { scrollTo } = useSmoothScroll();
  const [lines, setLines] = useState<Line[]>(INTRO);
  const [input, setInput] = useState("");
  const nextId = useRef(5);

  const run = (raw: string) => {
    const command = raw.trim().toLowerCase();
    if (!command) return;
    setInput("");
    if (command === "clear") {
      setLines([]);
      return;
    }

    let response = "";
    let kind: Line["kind"] = "output";
    switch (command) {
      case "help":
        response = "whoami · ls projects · about · projects · skills · contact · github · clear";
        break;
      case "whoami":
        response = "Fewzan Abdulkerim · full-stack engineer";
        break;
      case "ls projects":
        response = "eduos/  nebula/  alferid/  allcan/";
        break;
      case "about":
        response = "Full-stack engineer in Addis Ababa. I build education software, backend systems, and Rust protocols.";
        scrollTo("about");
        break;
      case "projects":
        response = "Opening selected work: EduOS, Nebula, AlFerid, AllCan, and more.";
        scrollTo("projects");
        break;
      case "skills":
        response = "C# · Rust · TypeScript · PostgreSQL · React · Next.js";
        scrollTo("skills");
        break;
      case "contact":
        response = "Opening the contact section.";
        scrollTo("contact");
        break;
      case "github":
        response = "github.com/fewzfewz";
        window.open("https://github.com/fewzfewz", "_blank", "noopener,noreferrer");
        break;
      default:
        response = "Unknown command. Type help to see the list.";
        kind = "error";
    }
    const id = nextId.current;
    nextId.current += 2;
    setLines((current) => [...current.slice(-9), { id, kind: "command", text: "$ " + command }, { id: id + 1, kind, text: response }]);
  };

  return (
    <section id="hero" className="hero-section relative flex min-h-[min(820px,100svh)] items-center overflow-hidden px-6 pb-20 pt-32 md:px-12">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-14 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--muted-text)] shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Based in Addis Ababa · Open to remote work
          </div>
          <p className="eyebrow mb-4">FULL-STACK ENGINEER / SYSTEMS BUILDER</p>
          <h1 className="hero-title max-w-[680px] text-[clamp(3.2rem,7.5vw,6.7rem)] leading-[.99] tracking-[-.075em] text-[var(--foreground)]">
            Software for <em>real</em> work.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-[var(--muted-text)]">
            I build tools for schools, teams, and developers. My work spans multi-school operations, production web apps, and a Rust blockchain devnet.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <button onClick={() => scrollTo("projects")} className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--foreground)] px-6 py-3 text-sm font-semibold text-[var(--background)] transition-transform hover:-translate-y-0.5">
              Explore projects <ArrowRight size={17} />
            </button>
            <a href="/cv.pdf" download className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--site-accent)]">
              Resume <Download size={16} />
            </a>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-t border-[var(--line)] pt-5 text-xs text-[var(--muted-text)]">
            <span>01 / Education platforms</span><span>02 / Backend systems</span><span>03 / Protocol research</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.12 }} className="min-w-0">
          <div className="terminal-shell overflow-hidden rounded-[28px] border shadow-2xl">
            <div className="terminal-bar flex items-center justify-between border-b px-5 py-4">
              <div className="flex items-center gap-3"><span className="terminal-dots flex gap-1.5"><i/><i/><i/></span><span className="flex items-center gap-1.5 text-xs font-semibold"><Terminal size={14}/> fewzan / terminal</span></div>
              <span className="text-[10px] uppercase tracking-widest opacity-60">interactive</span>
            </div>
            <div className="terminal-body flex h-[290px] flex-col justify-between p-5 font-mono text-[13px]">
              <div className="space-y-2 overflow-y-auto pr-2" aria-live="polite">
                {lines.map((line) => <div key={line.id} className={"terminal-line terminal-" + line.kind}>{line.text}</div>)}
              </div>
              <div>
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {COMMANDS.map((command) => <button key={command} type="button" onClick={() => run(command)} className="terminal-chip rounded-full px-3 py-1.5 text-[11px] transition-colors">{command}</button>)}
                </div>
                <form onSubmit={(event) => { event.preventDefault(); run(input); }} className="terminal-input flex items-center gap-2 rounded-xl border px-3 py-2.5">
                  <span aria-hidden="true" className="font-bold text-[var(--site-accent)]">~ $</span>
                  <input aria-label="Terminal command" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Try a command" className="min-w-0 flex-1 bg-transparent outline-none placeholder:opacity-50" />
                  <button type="submit" aria-label="Run command" className="cursor-pointer opacity-60 hover:opacity-100"><CornerDownLeft size={16}/></button>
                </form>
              </div>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between text-xs text-[var(--muted-text)]"><span>Interactive preview</span><a href="https://github.com/fewzfewz" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-[var(--foreground)]"><GitBranch size={14}/> GitHub</a></div>
        </motion.div>
      </div>
    </section>
  );
}
