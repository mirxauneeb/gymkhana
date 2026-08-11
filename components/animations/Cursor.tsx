"use client";

import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "button" | "view" | "explore";

/**
 * Custom cursor ring — desktop fine-pointer devices only.
 * Elements opt in via data-cursor="button" | "view" | "explore".
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<CursorMode>("default");

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    let raf = 0;
    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mx}px, ${my}px)`;
      }
      const target = (e.target as HTMLElement)?.closest?.("[data-cursor]");
      setMode(
        (target?.getAttribute("data-cursor") as CursorMode | null) ?? "default"
      );
    };

    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rx}px, ${ry}px)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const label = mode === "view" ? "VIEW" : mode === "explore" ? "EXPLORE" : "";
  const big = mode !== "default";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1000] hidden md:motion-safe:block"
    >
      {/* dot */}
      <div
        ref={dotRef}
        className="absolute -top-[3px] -left-[3px] h-1.5 w-1.5 rounded-full bg-brass-400 transition-opacity duration-200"
        style={{ opacity: big ? 0 : 1 }}
      />
      {/* ring */}
      <div ref={ringRef} className="absolute top-0 left-0">
        <div
          className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-all duration-300 ease-out ${
            big
              ? "h-16 w-16 border-brass-400/80 bg-char-950/50 backdrop-blur-sm"
              : "h-8 w-8 border-brass-400/40"
          }`}
        >
          {label && (
            <span className="text-[9px] font-semibold tracking-[0.2em] text-brass-300">
              {label}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
