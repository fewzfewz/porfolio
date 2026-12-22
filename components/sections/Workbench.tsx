import Link from "next/link";
import { ArrowUpRight, Box, Code2, GitBranch } from "lucide-react";
import WorkstationModel from "@/components/ui/WorkstationModel";

export default function Workbench() {
  return (
    <section aria-labelledby="workbench-title" className="px-6 pb-10 pt-8 md:px-12">
      <div className="case-card mx-auto grid max-w-6xl overflow-hidden rounded-[30px] border lg:grid-cols-[.9fr_1.1fr]">
        <div className="flex flex-col justify-between gap-10 p-8 md:p-12">
          <div>
            <p className="eyebrow mb-5">THE WORKBENCH / 01</p>
            <h2 id="workbench-title" className="max-w-md font-display text-4xl font-semibold tracking-[-.05em] text-[var(--foreground)] md:text-5xl">
              From the screen to the system.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-[var(--muted-text)]">
              I move between TypeScript, C#, and Rust. The work changes, but the routine is familiar: understand the workflow, build the feature, then test what happens at the edges.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <Link href="/projects/eduos" className="workbench-link group rounded-xl border border-[var(--line)] p-3 text-xs font-medium text-[var(--foreground)]">
              <Code2 size={17} className="mb-3 text-[var(--site-accent)]" /> School software <ArrowUpRight size={13} className="ml-auto mt-2 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/projects/nebula" className="workbench-link group rounded-xl border border-[var(--line)] p-3 text-xs font-medium text-[var(--foreground)]">
              <GitBranch size={17} className="mb-3 text-[var(--site-accent)]" /> Protocol work <ArrowUpRight size={13} className="ml-auto mt-2 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/projects/alferid" className="workbench-link group rounded-xl border border-[var(--line)] p-3 text-xs font-medium text-[var(--foreground)]">
              <Box size={17} className="mb-3 text-[var(--site-accent)]" /> Daily operations <ArrowUpRight size={13} className="ml-auto mt-2 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
        <div className="workbench-stage relative min-h-[350px] border-t border-[var(--line)] lg:min-h-[430px] lg:border-l lg:border-t-0">
          <div className="pointer-events-none absolute left-6 top-6 z-10 rounded-full border border-[var(--line)] bg-[var(--surface)]/80 px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider text-[var(--muted-text)]">3D / developer workstation</div>
          <WorkstationModel />
          <div className="pointer-events-none absolute bottom-6 left-6 z-10 text-[10px] font-mono text-[var(--muted-text)]">DRAG TO ROTATE</div>
          <a href="https://propcommons.github.io/propcommons/assets/mattashes/laptop/v1/" target="_blank" rel="noopener noreferrer" className="absolute bottom-6 right-6 z-10 text-[10px] font-mono text-[var(--muted-text)] hover:text-[var(--site-accent)]">CC0 model ↗</a>
        </div>
      </div>
    </section>
  );
}
