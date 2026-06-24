import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Fewzan Abdulkerim — Full-Stack & Blockchain Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0a0f1e",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -100,
            left: -100,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "rgba(6,182,212,0.15)",
            filter: "blur(80px)",
          }}
        />

        <div
          style={{
            position: "absolute",
            bottom: -100,
            right: -100,
            width: 350,
            height: 350,
            borderRadius: "50%",
            background: "rgba(139,92,246,0.15)",
            filter: "blur(80px)",
          }}
        />

        <div
          style={{
            color: "#06b6d4",
            fontSize: 16,
            fontWeight: 600,
            letterSpacing: "0.2em",
            marginBottom: 24,
            textTransform: "uppercase",
          }}
        >
          Portfolio · Open to Remote
        </div>

        <div
          style={{
            color: "#f1f5f9",
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: 16,
          }}
        >
          Fewzan Abdulkerim
        </div>

        <div
          style={{
            color: "#94a3b8",
            fontSize: 28,
            fontWeight: 400,
            marginBottom: 48,
          }}
        >
          Full-Stack Engineer · Blockchain Developer · Systems Thinker
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          {["NestJS", "Rust", "Next.js", "PostgreSQL", "Docker"].map((tag) => (
            <div
              key={tag}
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 999,
                padding: "8px 20px",
                color: "#94a3b8",
                fontSize: 16,
              }}
            >
              {tag}
            </div>
          ))}
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 80,
            right: 80,
            color: "#475569",
            fontSize: 16,
          }}
        >
          fewzan.dev
        </div>
      </div>
    ),
    { ...size },
  );
}
