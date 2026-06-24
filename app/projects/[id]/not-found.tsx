import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6" style={{ background: "#0a0f1e" }}>
      <h1
        className="font-display text-8xl font-bold select-none"
        style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.06)" }}
      >
        404
      </h1>
      <h2
        className="-mt-4 text-2xl font-bold text-white"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        Project not found.
      </h2>
      <p className="mt-2 text-base text-slate-400 font-sans">
        This project doesn&apos;t exist or has been removed.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center rounded-full px-6 py-3 text-sm font-sans text-slate-300 hover:text-white transition-colors duration-150"
        style={{
          background: "rgba(255,255,255,0.04)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        &larr; Back to Portfolio
      </Link>
    </div>
  );
}
