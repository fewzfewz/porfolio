"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

interface Point3D {
  x: number;
  y: number;
  z: number;
  baseX: number;
  baseY: number;
  baseZ: number;
  vx: number;
  vy: number;
  vz: number;
  radius: number;
  color: string;
}

export default function Canvas3DHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    const isDark = resolvedTheme === "dark";
    const particleCount = Math.min(width < 768 ? 45 : 85, 95);
    const particles: Point3D[] = [];

    // Colors
    const darkColors = ["#06b6d4", "#8b5cf6", "#38bdf8", "#a78bfa", "#22d3ee"];
    const lightColors = ["#0891b2", "#7c3aed", "#0284c7", "#6d28d9", "#0e7490"];
    const colors = isDark ? darkColors : lightColors;

    // Create 3D spherical / torus distribution of points
    const sphereRadius = Math.min(width, height) * 0.38;
    for (let i = 0; i < particleCount; i++) {
      // Golden spiral on sphere
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5);

      const x = sphereRadius * Math.sin(phi) * Math.cos(theta);
      const y = sphereRadius * Math.sin(phi) * Math.sin(theta);
      const z = sphereRadius * Math.cos(phi);

      particles.push({
        x,
        y,
        z,
        baseX: x,
        baseY: y,
        baseZ: z,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        vz: (Math.random() - 0.5) * 0.2,
        radius: Math.random() * 2 + 1.2,
        color: colors[i % colors.length],
      });
    }

    // Interactive mouse tracking in 3D
    let mouseX = 0;
    let mouseY = 0;
    let targetRotX = 0;
    let targetRotY = 0;
    let currentRotX = 0;
    let currentRotY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left - width / 2;
      const y = e.clientY - rect.top - height / 2;
      mouseX = x;
      mouseY = y;
      targetRotY = (x / width) * 0.9;
      targetRotX = -(y / height) * 0.9;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // 3D Rotation matrices
    let autoAngle = 0;
    const fov = 400;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth camera dampening
      currentRotX += (targetRotX - currentRotX) * 0.05;
      currentRotY += (targetRotY - currentRotY) * 0.05;
      autoAngle += 0.0035;

      const cosY = Math.cos(currentRotY + autoAngle);
      const sinY = Math.sin(currentRotY + autoAngle);
      const cosX = Math.cos(currentRotX);
      const sinX = Math.sin(currentRotX);

      // Projected points storage for connecting lines
      const projected: Array<{ px: number; py: number; pz: number; radius: number; color: string }> = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Slight drift
        p.baseX += p.vx;
        p.baseY += p.vy;
        p.baseZ += p.vz;

        // Bounce inside boundary
        if (Math.abs(p.baseX) > sphereRadius * 1.1) p.vx *= -1;
        if (Math.abs(p.baseY) > sphereRadius * 1.1) p.vy *= -1;
        if (Math.abs(p.baseZ) > sphereRadius * 1.1) p.vz *= -1;

        // Rotation around Y axis
        const x1 = p.baseX * cosY - p.baseZ * sinY;
        const z1 = p.baseZ * cosY + p.baseX * sinY;

        // Rotation around X axis
        const y2 = p.baseY * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.baseY * sinX;

        // Perspective projection
        const scale = fov / (fov + z2 + sphereRadius * 0.8);
        const px = x1 * scale + width / 2;
        const py = y2 * scale + height / 2;
        const pz = z2;

        projected.push({
          px,
          py,
          pz,
          radius: Math.max(0.5, p.radius * scale),
          color: p.color,
        });
      }

      // Draw connecting lines based on 3D proximity
      const maxDistance = width < 768 ? 85 : 120;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const p1 = projected[i];
          const p2 = projected[j];

          const dx = p1.px - p2.px;
          const dy = p1.py - p2.py;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * (isDark ? 0.22 : 0.12);
            ctx.beginPath();
            ctx.moveTo(p1.px, p1.py);
            ctx.lineTo(p2.px, p2.py);
            ctx.strokeStyle = isDark
              ? `rgba(6, 182, 212, ${alpha})`
              : `rgba(8, 145, 178, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw glowing particle nodes
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const opacity = Math.max(0.2, (p.pz + sphereRadius) / (sphereRadius * 2));

        // Outer subtle glow
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.radius * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = p.color + (isDark ? "25" : "15");
        ctx.fill();

        // Inner node
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = opacity;
        ctx.fill();
        ctx.globalAlpha = 1.0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-60 dark:opacity-75 transition-opacity duration-700"
    />
  );
}
