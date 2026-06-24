"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorState = "default" | "hover" | "click" | "text" | "hidden";

export default function CustomCursor() {
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [cursorState, setCursorState] = useState<CursorState>("default");
  const [cursorLabel, setCursorLabel] = useState("");

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    setIsTouchDevice(isTouch);
  }, []);

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useMotionValue(-100);
  const ringY = useMotionValue(-100);

  const dotSpringX = useSpring(dotX, { stiffness: 1000, damping: 50 });
  const dotSpringY = useSpring(dotY, { stiffness: 1000, damping: 50 });
  const ringSpringX = useSpring(ringX, { stiffness: 80, damping: 20 });
  const ringSpringY = useSpring(ringY, { stiffness: 80, damping: 20 });

  useEffect(() => {
    if (isTouchDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const label = (target as HTMLElement)
        .closest("[data-cursor-label]")
        ?.getAttribute("data-cursor-label") || "";
      setCursorLabel(label);

      if (
        target.matches(
          "a, button, [role='button'], .cursor-pointer, label, select, summary, input, textarea",
        )
      ) {
        setCursorState("hover");
      } else if (
        target.matches("p, span, h1, h2, h3, h4, li, blockquote, figcaption")
      ) {
        setCursorState("text");
      } else {
        setCursorState("default");
      }
    };

    const handleMouseDown = () => setCursorState("click");
    const handleMouseUp = () => setCursorState("default");
    const handleMouseLeave = () => setCursorState("hidden");
    const handleMouseEnter = () => setCursorState("default");

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    document.body.classList.add("custom-cursor-active");

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.body.classList.remove("custom-cursor-active");
    };
  }, [isTouchDevice, dotX, dotY, ringX, ringY]);

  if (isTouchDevice) return null;

  return (
    <>
      <motion.div
        style={{ x: dotSpringX, y: dotSpringY }}
        animate={{
          width: cursorState === "text" ? 2 : 8,
          height: cursorState === "text" ? 20 : 8,
          borderRadius: cursorState === "text" ? 2 : "50%",
          opacity:
            cursorState === "hidden" ? 0 : cursorState === "hover" ? 0.8 : 1,
          scaleX: cursorState === "hover" ? 0.3 : cursorState === "click" ? 0.8 : 1,
          scaleY: cursorState === "hover" ? 0.3 : cursorState === "click" ? 0.8 : 1,
        }}
        transition={{ duration: 0.1 }}
        className="fixed top-0 left-0 bg-cyan-400 pointer-events-none z-[9999]"
      />
      <motion.div
        style={{
          x: ringSpringX,
          y: ringSpringY,
          mixBlendMode: "difference" as const,
        }}
        animate={{
          width: 36,
          height: 36,
          opacity: cursorState === "hidden" || cursorState === "text" ? 0 : 1,
          scale:
            cursorState === "hover"
              ? 1.8
              : cursorState === "click"
                ? 0.9
                : 1,
          borderColor:
            cursorState === "hover"
              ? "rgba(255,255,255,0.9)"
              : "rgba(255,255,255,0.5)",
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 rounded-full border pointer-events-none z-[9998]"
      />
      <motion.div
        style={{ x: ringSpringX, y: ringSpringY }}
        animate={{
          opacity: cursorLabel ? 1 : 0,
          y: cursorLabel ? -28 : -20,
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 pointer-events-none z-[9997] -translate-x-1/2 -translate-y-full"
      >
        {cursorLabel && (
          <span className="bg-cyan-500 text-[#0a0f1e] text-xs font-semibold px-2 py-1 rounded-full whitespace-nowrap font-sans">
            {cursorLabel}
          </span>
        )}
      </motion.div>
    </>
  );
}
