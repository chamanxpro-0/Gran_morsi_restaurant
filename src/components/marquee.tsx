"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReduced } from "@/lib/gsap";
import { Star } from "./ui";

function Row({
  items,
  separatorClassName,
  hidden,
}: {
  items: string[];
  separatorClassName: string;
  hidden?: boolean;
}) {
  return (
    <div aria-hidden={hidden} className="flex shrink-0 items-center">
      {items.map((it, i) => (
        <span key={i} className="flex items-center">
          <span className="whitespace-nowrap px-5 font-display text-lg uppercase tracking-tight md:px-7 md:text-2xl">
            {it}
          </span>
          <Star className={`size-4 shrink-0 md:size-5 ${separatorClassName}`} />
        </span>
      ))}
    </div>
  );
}

export default function Marquee({
  items,
  className = "",
  speed = 1,
  separatorClassName = "",
}: {
  items: string[];
  className?: string;
  speed?: number;
  separatorClassName?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReduced()) return;
      const tween = gsap.to(track.current, {
        xPercent: -50,
        ease: "none",
        duration: 24 / speed,
        repeat: -1,
      });
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const v = Math.min(Math.abs(self.getVelocity()) / 800, 3.5);
          gsap.to(tween, { timeScale: 1 + v, duration: 0.35, overwrite: true });
        },
      });
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      className={`relative overflow-hidden border-y-2 border-ink py-3.5 md:py-4 ${className}`}
    >
      <div ref={track} className="flex w-max">
        <Row items={items} separatorClassName={separatorClassName} />
        <Row items={items} separatorClassName={separatorClassName} hidden />
      </div>
    </div>
  );
}
