"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReduced } from "@/lib/gsap";

export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (prefersReduced() || window.matchMedia("(hover: none)").matches)
        return;
      const el = ring.current;
      if (!el) return;

      gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0.4, opacity: 0 });
      const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });

      const onMove = (e: MouseEvent) => {
        xTo(e.clientX);
        yTo(e.clientY);
      };
      const onOver = (e: MouseEvent) => {
        const t = (e.target as HTMLElement).closest?.(
          "[data-cursor]",
        ) as HTMLElement | null;
        if (t) {
          if (label.current) label.current.textContent = t.dataset.cursor ?? "";
          gsap.to(el, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.7)" });
        } else {
          gsap.to(el, { scale: 0.4, opacity: 0, duration: 0.25 });
        }
      };

      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("mouseover", onOver, { passive: true });
      return () => {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseover", onOver);
      };
    },
    { scope: ring },
  );

  return (
    <div
      ref={ring}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[95] hidden h-20 w-20 items-center justify-center rounded-full border-2 border-ink bg-cream/95 opacity-0 shadow-hard-sm lg:flex"
    >
      <span
        ref={label}
        className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink"
      />
    </div>
  );
}
