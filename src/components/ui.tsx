"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, prefersReduced } from "@/lib/gsap";

export function Star({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M12 0c.9 6.3 5.7 11.1 12 12-6.3.9-11.1 5.7-12 12-.9-6.3-5.7-11.1-12-12C6.3 11.1 11.1 6.3 12 0z" />
    </svg>
  );
}

export function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowDown({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M12 4v15M6 13l6 6 6-6" />
    </svg>
  );
}

export function SectionLabel({
  index,
  children,
  dark = false,
}: {
  index: string;
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] md:text-xs ${
        dark ? "text-cream/80" : "text-ink-2"
      }`}
    >
      <Star
        className={`size-4 shrink-0 animate-[spin_9s_linear_infinite] ${
          dark ? "text-butter" : "text-tomato"
        }`}
      />
      <span className="whitespace-nowrap">
        {index} — {children}
      </span>
      <span className="h-px flex-1 bg-current opacity-25" />
    </div>
  );
}

export function Magnetic({
  children,
  strength = 0.35,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (prefersReduced() || window.matchMedia("(hover: none)").matches)
        return;
      const el = ref.current;
      if (!el) return;
      const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3" });
      const move = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * strength);
        yTo((e.clientY - (r.top + r.height / 2)) * strength);
      };
      const leave = () => {
        xTo(0);
        yTo(0);
      };
      el.addEventListener("mousemove", move);
      el.addEventListener("mouseleave", leave);
      return () => {
        el.removeEventListener("mousemove", move);
        el.removeEventListener("mouseleave", leave);
      };
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={`inline-block ${className}`}>
      {children}
    </div>
  );
}

/** Playful zig-zag divider between color blocks.
 *  Teeth of `fill` (next section's color) rise into a band of `bgClass` (previous section's color). */
export function Zig({ bgClass, fill }: { bgClass: string; fill: string }) {
  let d = "M0,38 ";
  const teeth = 40;
  for (let i = 0; i < teeth; i++) {
    d += `L${i * 36 + 18},0 L${(i + 1) * 36},38 `;
  }
  d += "Z";
  return (
    <div className={`${bgClass} -mb-px`} aria-hidden>
      <svg
        viewBox="0 0 1440 38"
        preserveAspectRatio="none"
        className="block h-[20px] w-full md:h-[32px]"
      >
        <path d={d} fill={fill} />
      </svg>
    </div>
  );
}

/** Liquid sauce divider — layered waves of `fill` (next section's color) drift
 *  slowly inside a band of `band` (previous section's color, any CSS color or var()).
 *  Lightweight vector shape transition; static when reduced motion is preferred. */
export function SauceWave({ band, fill }: { band: string; fill: string }) {
  const front = useRef<SVGPathElement>(null);
  const back = useRef<SVGPathElement>(null);

  /** Wavy top edge with one slow "drip" hump per 360-unit period, tiled 8×. */
  const wave = (base: number, amp: number) => {
    let d = `M0,${base} `;
    for (let i = 0; i < 8; i++) {
      const x = i * 360;
      d += `C${x + 30},${base + amp * 0.4} ${x + 60},${base + amp * 0.45} ${x + 90},${base - amp * 0.1} `;
      d += `C${x + 120},${base - amp * 0.55} ${x + 135},${base - amp} ${x + 165},${base - amp} `;
      d += `C${x + 195},${base - amp} ${x + 225},${base - amp * 0.7} ${x + 255},${base - amp * 0.25} `;
      d += `C${x + 285},${base + amp * 0.15} ${x + 300},${base + amp * 0.35} ${x + 330},${base + amp * 0.2} `;
      d += `C${x + 345},${base + amp * 0.08} ${x + 352},${base} ${x + 360},${base} `;
    }
    d += "L2880,96 L0,96 Z";
    return d;
  };

  useGSAP(() => {
    if (prefersReduced()) return;
    // drift exactly one wave period (-12.5% of the 2880-unit path) for a seamless loop
    if (front.current)
      gsap.to(front.current, {
        xPercent: -12.5,
        duration: 9,
        ease: "none",
        repeat: -1,
      });
    if (back.current)
      gsap.fromTo(
        back.current,
        { xPercent: -12.5 },
        { xPercent: 0, duration: 13, ease: "none", repeat: -1 },
      );
  }, []);

  return (
    <div
      className="-mb-px overflow-hidden"
      style={{ background: band }}
      aria-hidden
    >
      <svg
        viewBox="0 0 2880 96"
        preserveAspectRatio="none"
        className="block h-[26px] w-[200%] md:h-[44px]"
      >
        <path ref={back} d={wave(66, 14)} fill={fill} opacity={0.4} />
        <path ref={front} d={wave(56, 30)} fill={fill} />
      </svg>
    </div>
  );
}
