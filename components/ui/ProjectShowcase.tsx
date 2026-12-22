import { Activity, ArrowUpRight, BookOpen, GraduationCap, Layers3, LockKeyhole, Network, ShieldCheck, Smartphone, Wallet } from "lucide-react";

export default function ProjectShowcase({ project, compact = false }: { project: "eduos" | "nebula"; compact?: boolean }) {
  if (project === "eduos") {
    return (
      <div className={`showcase showcase-eduos ${compact ? "showcase-compact" : ""}`} aria-label="Illustration of the EduOS multi school dashboard">
        <div className="showcase-topline"><span className="showcase-brand"><GraduationCap size={16} /> eduos<span className="showcase-brand-dot">.</span></span><span className="showcase-live"><span /> WEB + MOBILE</span></div>
        <div className="showcase-main">
          <div className="showcase-rail"><div className="rail-active"><Layers3 size={16} /></div><BookOpen size={16} /><Wallet size={16} /><ShieldCheck size={16} /></div>
          <div className="showcase-content">
            <div className="showcase-eyebrow">PLATFORM / OVERVIEW</div>
            <div className="showcase-title-row"><div><strong>One platform.<br />Every school.</strong><span>Operate campuses with isolated data and shared tools.</span></div><div className="school-platforms"><div className="school-avatar">E</div><div className="school-mobile"><Smartphone size={13} /> EXPO APP</div></div></div>
            <div className="school-cards"><div><small>01 / ONBOARD</small><b>Provision a school</b><span>Dedicated database + defaults</span></div><div><small>02 / OPERATE</small><b>One connected workspace</b><span>Academics, people & finance</span></div><div><small>03 / GROW</small><b>Scale with confidence</b><span>Plans, permissions & insights</span></div></div>
            <div className="showcase-flow"><span>PLATFORM</span><i /><span>ISOLATED SCHOOL</span><i /><span>ROLE PORTALS</span><ArrowUpRight size={14} /></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`showcase showcase-nebula ${compact ? "showcase-compact" : ""}`} aria-label="Illustration of Nebula's validator network and execution layers">
      <div className="showcase-topline"><span className="showcase-brand"><Network size={16} /> NEBULA<span className="showcase-brand-dot">✦</span></span><span className="showcase-live"><span /> PRE-MAINNET DEVNET</span></div>
      <div className="nebula-orbit"><div className="orbit-ring orbit-ring-one"/><div className="orbit-ring orbit-ring-two"/><div className="orbit-core">N</div><div className="orbit-node orbit-a"/><div className="orbit-node orbit-b"/><div className="orbit-node orbit-c"/><div className="orbit-node orbit-d"/></div>
      <div className="nebula-caption"><div className="showcase-eyebrow">RUST / SOVEREIGN L1</div><strong>Consensus, execution,<br />and the network beneath.</strong><span>Built from protocol rules to explorer UI.</span></div>
      <div className="nebula-pipeline"><span><ShieldCheck size={14}/> BFT FINALITY</span><span><Activity size={14}/> EVM EXECUTION</span><span><LockKeyhole size={14}/> ML-DSA-65</span></div>
    </div>
  );
}
