"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, SplitText, useGSAP, prefersReduced } from "@/lib/gsap";

/** Brief (≈2.4s), skippable brand reveal: color curtains, a warm light sweep
 *  across the name, garnish dots dropping in. Honors reduced-motion. */
export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const ink = useRef<HTMLDivElement>(null);
  const tomato = useRef<HTMLDivElement>(null);
  const basil = useRef<HTMLDivElement>(null);
  const butter = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLHeadingElement>(null);
  const label = useRef<HTMLParagraphElement>(null);
  const sweep = useRef<HTMLDivElement>(null);
  const dots = useRef<HTMLDivElement>(null);
  const skipBtn = useRef<HTMLButtonElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [gone, setGone] = useState(false);

  useGSAP(
    () => {
      if (prefersReduced()) {
        setGone(true);
        onComplete();
        return;
      }
      document.documentElement.classList.add("is-loading");

      const chars =
        word.current && SplitText
          ? new SplitText(word.current, { type: "chars" })
          : null;

      const tl = gsap.timeline({
        defaults: { ease: "expo.inOut" },
        onComplete: () => {
          document.documentElement.classList.remove("is-loading");
          setGone(true);
          onComplete();
        },
      });
      tlRef.current = tl;

      if (chars && chars.chars.length) {
        tl.fromTo(
          chars.chars,
          { yPercent: 120 },
          { yPercent: 0, duration: 0.75, ease: "expo.out", stagger: 0.04 },
        );
      }
      tl.fromTo(
        label.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" },
        0.35,
      )
        // warm light sweep across the name
        .fromTo(
          sweep.current,
          { xPercent: -350 },
          { xPercent: 480, duration: 0.7, ease: "power2.inOut" },
          0.6,
        )
        // garnish dots drop in with a bounce
        .fromTo(
          dots.current?.children ?? [],
          { y: -46, scale: 0.4, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.55,
            ease: "bounce.out",
            stagger: 0.12,
          },
          0.7,
        )
        .fromTo(
          skipBtn.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.3, ease: "none" },
          0.45,
        )
        .to({}, { duration: 0.28 })
        .to(ink.current, { yPercent: -100, duration: 0.68 }, "out")
        .to(tomato.current, { yPercent: -100, duration: 0.68 }, "out+=0.08")
        .to(basil.current, { yPercent: -100, duration: 0.68 }, "out+=0.16")
        .to(butter.current, { yPercent: -100, duration: 0.68 }, "out+=0.24");
    },
    { scope: root },
  );

  const skip = () => tlRef.current?.progress(1);

  useEffect(() => {
    if (gone) return;
    const onKey = (e: KeyboardEvent) => {
      if (["Escape", "Enter", " "].includes(e.key)) skip();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [gone]);

  if (gone) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100]"
      role="status"
      aria-label="Loading — press Escape to skip"
      onClick={skip}
    >
      <div ref={butter} className="absolute inset-0 bg-butter" />
      <div ref={basil} className="absolute inset-0 bg-basil" />
      <div ref={tomato} className="absolute inset-0 bg-tomato" />
      <div
        ref={ink}
        className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-ink"
      >
        <div className="relative overflow-hidden px-4">
          <h2 className="font-display text-[clamp(2.8rem,9vw,7.5rem)] font-semibold uppercase leading-none tracking-tight text-cream">
            <span ref={word} className="inline-block">
              Gran Morsi
            </span>
          </h2>
          {/* warm light sweep */}
          <div
            ref={sweep}
            aria-hidden
            className="pointer-events-none absolute inset-y-[8%] left-0 w-[26%] -skew-x-12 rounded-full bg-gradient-to-r from-transparent via-butter/45 to-transparent mix-blend-screen blur-[7px]"
          />
        </div>
        {/* garnish dots */}
        <div ref={dots} aria-hidden className="flex items-center gap-3">
          <span className="block size-3 rounded-full bg-tomato" />
          <span className="block size-3 rounded-full bg-[#4c8a5c]" />
          <span className="block size-3 rounded-full bg-butter" />
        </div>
        <p
          ref={label}
          className="text-[11px] font-semibold uppercase tracking-[0.4em] text-cream/70"
        >
          Modern Italian · Tribeca, NYC
        </p>
      </div>
      <button
        ref={skipBtn}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          skip();
        }}
        className="absolute bottom-8 right-8 rounded-full border-2 border-cream/70 bg-cream/10 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.22em] text-cream opacity-0 backdrop-blur-sm transition-colors hover:bg-cream hover:text-ink"
      >
        Skip intro
      </button>
    </div>
  );
}
