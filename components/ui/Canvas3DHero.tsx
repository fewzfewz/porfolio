"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

interface Star {
  x: number;
  y: number;
  z: number;
  pz: number;
  size: number;
  color: string;
  glowColor: string;
  twinkleSpeed: number;
  twinklePhase: number;
  isBright?: boolean;
}

interface GalaxyStar {
  dist: number;
  angle: number;
  armIndex: number;
  speed: number;
  z: number;
  size: number;
  color: string;
  glowColor: string;
  twinklePhase: number;
  twinkleSpeed: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

export default function Canvas3DHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    if (resolvedTheme !== "dark" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;

    const handleResize = () => {
      if (!canvas) return;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    };

    window.addEventListener("resize", handleResize);

    const isDark = resolvedTheme === "dark";
    const isMobile = width < 768;

    // Realistic Astronomical Stellar Palette (Planck Spectral Distribution)
    const starTypesDark = [
      { core: "#ffffff", glow: "rgba(255, 255, 255, 0.45)" }, // Class A (Pure White / Sirius)
      { core: "#e0f2fe", glow: "rgba(186, 230, 253, 0.40)" }, // Class B (Blue-White / Rigel)
      { core: "#bae6fd", glow: "rgba(125, 211, 252, 0.40)" }, // Class O (Cyan Diamond)
      { core: "#c7d2fe", glow: "rgba(165, 180, 252, 0.35)" }, // Class B (Vega Sapphire)
      { core: "#fef08a", glow: "rgba(254, 240, 138, 0.35)" }, // Class F (Starlight Gold / Capella)
      { core: "#fbcfe8", glow: "rgba(244, 114, 182, 0.30)" }, // Class M (Nebula Pink)
    ];

    const starTypesLight = [
      { core: "#0284c7", glow: "rgba(2, 132, 199, 0.35)" },
      { core: "#0891b2", glow: "rgba(8, 145, 178, 0.35)" },
      { core: "#4f46e5", glow: "rgba(79, 70, 229, 0.35)" },
      { core: "#7c3aed", glow: "rgba(124, 58, 237, 0.30)" },
      { core: "#d97706", glow: "rgba(217, 119, 6, 0.35)" },
      { core: "#db2777", glow: "rgba(219, 39, 119, 0.30)" },
    ];

    const starTypes = isDark ? starTypesDark : starTypesLight;

    // --- 1. Realistic Deep Space 3D Starfield ---
    const starCount = isMobile ? 260 : 520;
    const stars: Star[] = [];
    const maxZ = 1200;

    for (let i = 0; i < starCount; i++) {
      const type = starTypes[i % starTypes.length];
      const isBright = Math.random() < 0.12; // 12% bright primary stars
      const baseSize = isBright ? Math.random() * 1.6 + 1.8 : Math.random() * 1.2 + 0.6;

      stars.push({
        x: (Math.random() - 0.5) * width * 3.0,
        y: (Math.random() - 0.5) * height * 3.0,
        z: Math.random() * maxZ,
        pz: 0,
        size: baseSize,
        color: type.core,
        glowColor: type.glow,
        twinkleSpeed: 0.015 + Math.random() * 0.035,
        twinklePhase: Math.random() * Math.PI * 2,
        isBright,
      });
      stars[i].pz = stars[i].z;
    }

    // --- 2. Realistic Spiral Galaxy Star Cluster (3 Arms + Dense Galactic Bulge) ---
    const galaxyStarCount = isMobile ? 220 : 450;
    const galaxyStars: GalaxyStar[] = [];
    const arms = 3;
    const maxGalaxyRadius = Math.min(width, height) * (isMobile ? 0.46 : 0.42);

    for (let i = 0; i < galaxyStarCount; i++) {
      const armIndex = i % arms;
      // Clustered towards the core + logarithmic spiral distribution
      const dist = Math.pow(Math.random(), 0.65) * maxGalaxyRadius;
      const angle =
        (armIndex * ((Math.PI * 2) / arms)) +
        (dist * 0.012) +
        ((Math.random() - 0.5) * 0.4);

      const type = starTypes[i % starTypes.length];
      const isBulge = dist < maxGalaxyRadius * 0.25;
      const size = isBulge
        ? Math.random() * 1.8 + 1.2
        : Math.random() * 1.6 + 0.8;

      galaxyStars.push({
        dist,
        angle,
        armIndex,
        speed: 0.0012 + (1 - dist / maxGalaxyRadius) * 0.0025,
        z: (Math.random() - 0.5) * 45,
        size,
        color: isBulge && isDark ? "#ffffff" : type.core,
        glowColor: type.glow,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.02 + Math.random() * 0.04,
      });
    }

    // --- 3. Shooting Stars / Meteors ---
    const shootingStars: ShootingStar[] = [];
    const spawnShootingStar = () => {
      if (shootingStars.length >= 2) return;
      const startFromLeft = Math.random() > 0.5;
      const startX = startFromLeft
        ? Math.random() * (width * 0.4)
        : width * 0.6 + Math.random() * (width * 0.4);
      const startY = Math.random() * (height * 0.35);
      const angle = startFromLeft
        ? Math.PI / 4 + (Math.random() - 0.5) * 0.25
        : (Math.PI * 3) / 4 + (Math.random() - 0.5) * 0.25;
      const speed = 14 + Math.random() * 8;

      shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 110 + Math.random() * 90,
        life: 0,
        maxLife: 32 + Math.random() * 20,
        color: isDark ? "#ffffff" : "#0284c7",
        size: Math.random() * 1.5 + 2.0,
      });
    };

    // --- 4. Interactive Mouse Camera Steering ---
    let targetCamX = 0;
    let targetCamY = 0;
    let currentCamX = 0;
    let currentCamY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetCamX = (e.clientX - width / 2) * 0.12;
      targetCamY = (e.clientY - height / 2) * 0.12;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // --- 5. Scroll Expansion: Strictly Bound to Scroll Position ---
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let currentExpansion = 1.0;
    let targetExpansion = 1.0;
    let scrollProgress = 0;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = Math.abs(currentScrollY - lastScrollY);
      scrollVelocity = Math.min(scrollVelocity + delta * 0.05, 3.5);
      lastScrollY = currentScrollY;

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress = docHeight > 0 ? currentScrollY / docHeight : 0;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    let clock = 0;

    const render = () => {
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);
      clock += 0.02;

      // Spawn shooting stars occasionally
      if (Math.random() < 0.018) {
        spawnShootingStar();
      }

      // Smooth velocity decay
      scrollVelocity *= 0.90;
      if (scrollVelocity < 0.001) scrollVelocity = 0;

      // STRICT SCROLL POSITION LOCK: Expands on scroll down, stays fixed at that size, minimizes only on scroll up
      targetExpansion = 1.0 + (scrollProgress * 1.4);
      currentExpansion += (targetExpansion - currentExpansion) * 0.1;

      // Camera dampening
      currentCamX += (targetCamX - currentCamX) * 0.05;
      currentCamY += (targetCamY - currentCamY) * 0.05;

      const centerX = width / 2 - currentCamX;
      const centerY = height / 2 - currentCamY;

      // --- 1. Deep Space Galactic Core Nebula Glow ---
      const nebulaRadius = maxGalaxyRadius * currentExpansion * 1.1;
      const nebulaGrad = ctx.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        nebulaRadius
      );
      nebulaGrad.addColorStop(0, isDark ? "rgba(6, 182, 212, 0.16)" : "rgba(8, 145, 178, 0.10)");
      nebulaGrad.addColorStop(0.35, isDark ? "rgba(139, 92, 246, 0.12)" : "rgba(124, 58, 237, 0.07)");
      nebulaGrad.addColorStop(0.7, isDark ? "rgba(236, 72, 153, 0.05)" : "rgba(219, 39, 119, 0.03)");
      nebulaGrad.addColorStop(1, "rgba(0,0,0,0)");

      ctx.fillStyle = nebulaGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, nebulaRadius, 0, Math.PI * 2);
      ctx.fill();

      // --- 2. Render Deep Space 3D Stars (Realistic Astronomical Optics) ---
      const warpSpeed = 0.55 + scrollVelocity * 1.0;

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        star.pz = star.z;
        star.z -= warpSpeed;

        if (star.z <= 1) {
          star.z = maxZ;
          star.pz = maxZ;
          star.x = (Math.random() - 0.5) * width * 3.0;
          star.y = (Math.random() - 0.5) * height * 3.0;
        }

        const fov = 360;
        const scale = fov / star.z;
        const sx = star.x * scale + centerX;
        const sy = star.y * scale + centerY;

        if (sx < 0 || sx > width || sy < 0 || sy > height) continue;

        // Stellar scintillation (natural atmospheric twinkling)
        const twinkle = Math.sin(clock * star.twinkleSpeed * 30 + star.twinklePhase) * 0.35 + 0.65;
        const depthAlpha = Math.min(1.0, Math.max(0.3, (1 - star.z / maxZ) * 1.35));
        const alpha = depthAlpha * twinkle;

        const starRadius = Math.max(0.65, star.size * scale * (isDark ? 1.0 : 0.9));

        // Soft Outer Stellar Aura for bright stars
        if (star.isBright) {
          ctx.beginPath();
          ctx.arc(sx, sy, starRadius * 3.2, 0, Math.PI * 2);
          ctx.fillStyle = star.glowColor;
          ctx.globalAlpha = alpha * 0.7;
          ctx.fill();
        }

        // Intensely Bright Solid Stellar Core
        ctx.beginPath();
        ctx.arc(sx, sy, starRadius, 0, Math.PI * 2);
        ctx.fillStyle = isDark && star.isBright ? "#ffffff" : star.color;
        ctx.globalAlpha = alpha;
        ctx.fill();
        ctx.globalAlpha = 1.0;
      }

      // --- 3. Render Spiral Galaxy Stars (Clear, Natural Cosmic Star Lanes) ---
      for (let i = 0; i < galaxyStars.length; i++) {
        const gs = galaxyStars[i];
        gs.angle += gs.speed + scrollVelocity * 0.0015;

        const r = gs.dist * currentExpansion;
        const gx = centerX + Math.cos(gs.angle) * r;
        const gy = centerY + Math.sin(gs.angle) * r * 0.55; // Natural inclined perspective

        if (gx < 0 || gx > width || gy < 0 || gy > height) continue;

        const twinkle = Math.sin(clock * gs.twinkleSpeed * 30 + gs.twinklePhase) * 0.3 + 0.7;
        const alpha = (isDark ? 0.95 : 0.8) * twinkle;

        // Star Halo
        ctx.beginPath();
        ctx.arc(gx, gy, gs.size * 2.4, 0, Math.PI * 2);
        ctx.fillStyle = gs.glowColor;
        ctx.globalAlpha = alpha * 0.6;
        ctx.fill();

        // Star Hot White/Colored Center
        ctx.beginPath();
        ctx.arc(gx, gy, gs.size, 0, Math.PI * 2);
        ctx.fillStyle = isDark && gs.dist < maxGalaxyRadius * 0.3 ? "#ffffff" : gs.color;
        ctx.globalAlpha = alpha;
        ctx.fill();
        ctx.globalAlpha = 1.0;
      }

      // --- 4. Render Shooting Stars / Meteors ---
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i];
        ss.life += 1;
        ss.x += ss.vx;
        ss.y += ss.vy;

        const progress = ss.life / ss.maxLife;
        if (progress >= 1) {
          shootingStars.splice(i, 1);
          continue;
        }

        const alpha = Math.sin(progress * Math.PI) * (isDark ? 0.95 : 0.85);
        const tailMag = Math.hypot(ss.vx, ss.vy);
        const tailX = ss.x - (ss.vx / tailMag) * ss.length;
        const tailY = ss.y - (ss.vy / tailMag) * ss.length;

        const meteorGrad = ctx.createLinearGradient(tailX, tailY, ss.x, ss.y);
        meteorGrad.addColorStop(0, "rgba(255,255,255,0)");
        meteorGrad.addColorStop(0.7, isDark ? "rgba(6, 182, 212, 0.45)" : "rgba(8, 145, 178, 0.35)");
        meteorGrad.addColorStop(1, "#ffffff");

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(ss.x, ss.y);
        ctx.strokeStyle = meteorGrad;
        ctx.lineWidth = ss.size;
        ctx.globalAlpha = alpha;
        ctx.stroke();

        // Meteor Head Flare
        ctx.beginPath();
        ctx.arc(ss.x, ss.y, ss.size * 1.8, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
        ctx.globalAlpha = 1.0;
      }

      ctx.restore();
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 hidden h-screen w-screen dark:block dark:opacity-10"
      style={{ willChange: "transform" }}
    />
  );
}
