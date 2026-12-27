"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { FEATURED, type GarnishKind } from "@/lib/menu";
import { gsap, useGSAP, prefersReduced } from "@/lib/gsap";
import { SectionLabel, SauceWave, ArrowRight } from "./ui";

const N = FEATURED.length;
const INK = "#211711";
const SHADOW = "drop-shadow(3px 3px 0 rgba(33,23,17,0.85))";

/* ---------- flat garnish illustrations ---------- */

function Garnish({ kind }: { kind: GarnishKind }) {
  const common = {
    viewBox: "0 0 64 64",
    className: "block h-auto w-full",
    style: { filter: SHADOW },
    "aria-hidden": true as const,
  };
  switch (kind) {
    case "basil":
      return (
        <svg {...common}>
          <path
            d="M32 7 C46 13 54 30 48 44 C42 56 22 56 16 44 C10 30 18 13 32 7 Z"
            fill="#4c8a5c"
            stroke={INK}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M32 12 V50 M32 24 L23.5 19 M32 34 L22.5 29 M32 42 L24.5 38 M32 50 C32 56 30 60 27 62"
            fill="none"
            stroke={INK}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "tomato":
      return (
        <svg {...common}>
          <circle cx="32" cy="33" r="22" fill="#e14b1f" stroke={INK} strokeWidth="3" />
          <circle cx="32" cy="33" r="14.5" fill="#ef7b52" />
          {Array.from({ length: 6 }).map((_, i) => {
            const a = (i / 6) * Math.PI * 2;
            return (
              <circle
                key={i}
                cx={32 + Math.cos(a) * 8}
                cy={33 + Math.sin(a) * 8}
                r="2.4"
                fill="#f8d9bd"
              />
            );
          })}
          <circle cx="32" cy="33" r="3.4" fill="#e14b1f" />
        </svg>
      );
    case "cheese":
      return (
        <svg {...common}>
          <path
            d="M13 46 L26 15 L52 24 L52 44 L26 54 Z"
            fill="#f2b441"
            stroke={INK}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M27 18 L31 48" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M40 26 L42 40" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case "chili":
      return (
        <svg {...common}>
          <path
            d="M13 39 Q15 53 31 55 Q48 57 54 43 Q57 35 51 33 Q46 32 45 38 Q43 50 29 48 Q18 46 17 37 Q16 32 13 33 Q11 35 13 39 Z"
            fill="#d23c1a"
            stroke={INK}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M16 35 Q11 27 17 20 Q21 26 20 33 Z"
            fill="#4c8a5c"
            stroke={INK}
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "lemon":
      return (
        <svg {...common}>
          <circle cx="32" cy="33" r="22" fill="#f2c94c" stroke={INK} strokeWidth="3" />
          <circle cx="32" cy="33" r="14.5" fill="#faf0c8" />
          {Array.from({ length: 6 }).map((_, i) => {
            const a = (i / 6) * Math.PI * 2;
            return (
              <line
                key={i}
                x1={32 + Math.cos(a) * 4}
                y1={33 + Math.sin(a) * 4}
                x2={32 + Math.cos(a) * 13}
                y2={33 + Math.sin(a) * 13}
                stroke="#d9a441"
                strokeWidth="3"
                strokeLinecap="round"
              />
            );
          })}
          <circle cx="32" cy="33" r="3" fill="#f2c94c" />
        </svg>
      );
    case "olive":
      return (
        <svg {...common}>
          <g transform="rotate(18 32 34)">
            <ellipse cx="32" cy="36" rx="13" ry="18" fill="#3d5a35" stroke={INK} strokeWidth="3" />
          </g>
          <circle cx="36.5" cy="20" r="4.6" fill="#e14b1f" stroke={INK} strokeWidth="2.6" />
        </svg>
      );
  }
}

function Fork() {
  return (
    <svg
      viewBox="0 0 64 160"
      className="block h-auto w-full"
      style={{ filter: SHADOW }}
      aria-hidden
    >
      <g fill="#d9a441" stroke={INK} strokeWidth="3" strokeLinejoin="round">
        <rect x="11" y="8" width="7" height="40" rx="3.5" />
        <rect x="23" y="5" width="7" height="43" rx="3.5" />
        <rect x="34" y="5" width="7" height="43" rx="3.5" />
        <rect x="46" y="8" width="7" height="40" rx="3.5" />
        <rect x="9" y="44" width="46" height="17" rx="8.5" />
        <path d="M25 61 L39 61 L36 92 L28 92 Z" />
        <rect x="26" y="90" width="12" height="62" rx="6" />
      </g>
    </svg>
  );
}

/** light accents get ink text, dark accents get cream text */
function inkOn(hex: string) {
  const n = hex.replace("#", "");
  const r = parseInt(n.slice(0, 2), 16);
  const g = parseInt(n.slice(2, 4), 16);
  const b = parseInt(n.slice(4, 6), 16);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.55;
}

export default function FeaturedStage() {
  const wrap = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLElement>(null);
  const ribbon = useRef<HTMLDivElement>(null);
  const shadow = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const priceRef = useRef<HTMLDivElement>(null);
  const forkAnchor = useRef<HTMLDivElement>(null);
  const forkInner = useRef<HTMLDivElement>(null);

  const plates = useRef<(HTMLDivElement | null)[]>([]);
  const garnishRefs = useRef<(HTMLDivElement | null)[][]>(FEATURED.map(() => []));
  const crumbRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const anim = useRef(false);
  const inView = useRef(false);
  const serveTl = useRef<gsap.core.Timeline | null>(null);
  const drag = useRef<{
    active: boolean;
    startX: number;
    vx: number;
    lastX: number;
    lastT: number;
  } | null>(null);
  const suppressClick = useRef(false);

  const active = FEATURED[index];
  const liftGarnish = active.garnish.find((g) => g.lift) ?? active.garnish[0];
  const forkFromLeft = liftGarnish.x < 50;

  const resetServe = () => {
    serveTl.current?.kill();
    serveTl.current = null;
    if (forkInner.current) gsap.set(forkInner.current, { opacity: 0 });
    garnishRefs.current.forEach((arr) =>
      arr.forEach((el) => el && gsap.set(el, { y: 0 })),
    );
  };

  /** the small serving moment: a fork glides in, lifts one garnish, crumbs fall */
  const serve = () => {
    if (prefersReduced() || !forkInner.current) return;
    const d = FEATURED[indexRef.current];
    const gi = Math.max(
      0,
      d.garnish.findIndex((g) => g.lift),
    );
    const g = d.garnish[gi];
    if (forkAnchor.current) {
      forkAnchor.current.style.left = `${g.x}%`;
      forkAnchor.current.style.top = `${g.y}%`;
    }
    const liftEl = garnishRefs.current[indexRef.current]?.[gi];
    const crumbs = crumbRefs.current.filter(Boolean) as HTMLSpanElement[];
    resetServe();
    gsap.set(liftEl ?? {}, { y: 0 });

    /* approach from below, tines sliding under the garnish */
    const fromLeft = g.x < 50;
    const ex = fromLeft ? -24 : 24;

    const stl = gsap.timeline({ delay: 0.55 });
    stl
      .set(forkInner.current, { x: ex, y: 104, opacity: 0 })
      .set(crumbs, { x: 0, y: 0, opacity: 0 })
      .to(forkInner.current, {
        x: 0,
        y: 0,
        opacity: 1,
        duration: 0.45,
        ease: "power2.out",
      });
    if (liftEl)
      stl.to(
        [forkInner.current, liftEl],
        { y: "-=30", duration: 0.32, ease: "power2.inOut" },
        "+=0.08",
      );
    stl
      .to(crumbs, { opacity: 1, duration: 0.06 }, "<")
      .to(
        crumbs,
        {
          y: 70,
          x: (i: number) => (i - 2) * 16,
          opacity: 0,
          duration: 0.55,
          ease: "power1.in",
          stagger: 0.05,
        },
        "<",
      );
    if (liftEl)
      stl.to(
        [forkInner.current, liftEl],
        { y: "+=30", duration: 0.3, ease: "power2.inOut" },
        "-=0.12",
      );
    stl.to(forkInner.current, {
      x: ex,
      y: 104,
      opacity: 0,
      duration: 0.4,
      ease: "power2.in",
    });
    serveTl.current = stl;
  };

  /** coordinated 1.2–1.4s transition between featured plates */
  const go = (dir: number, target?: number) => {
    if (anim.current) return;
    const cur = indexRef.current;
    const nx = target ?? (cur + dir + N) % N;
    if (nx === cur) return;
    const sign = target !== undefined ? (target > cur ? 1 : -1) : dir;
    const d = FEATURED[nx];
    anim.current = true;
    resetServe();
    indexRef.current = nx;

    const curPlate = plates.current[cur];
    const nxPlate = plates.current[nx];
    const curG = (garnishRefs.current[cur] ?? []).filter(Boolean);
    const nxG = (garnishRefs.current[nx] ?? []).filter(Boolean);

    /* hide any plate that a cancelled drag may have peeked in */
    plates.current.forEach((p, i) => {
      if (p && i !== cur && i !== nx) gsap.set(p, { opacity: 0, x: 0 });
    });

    if (prefersReduced()) {
      setIndex(nx);
      gsap.to(curPlate, { opacity: 0, scale: 0.94, rotate: 0, duration: 0.22 });
      gsap.to(curG, { opacity: 0, scale: 0.6, duration: 0.18 });
      gsap.delayedCall(0.26, () => {
        wrap.current?.style.setProperty("--stage-bg", d.bg);
        wrap.current?.style.setProperty("--stage-accent", d.accent);
        gsap.fromTo(
          nxPlate,
          { opacity: 0, scale: 0.96, rotate: 0 },
          { opacity: 1, scale: 1, rotate: 0, duration: 0.3 },
        );
        gsap.fromTo(
          nxG,
          { opacity: 0, scale: 0.7 },
          { opacity: 1, scale: 1, duration: 0.3, stagger: 0.03 },
        );
        anim.current = false;
      });
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        anim.current = false;
        serve();
      },
    });

    // text drifts out (snappy)
    tl.to(
      [nameRef.current, descRef.current, priceRef.current],
      { y: -14, opacity: 0, duration: 0.2, ease: "power2.in", stagger: 0.02 },
      0.26,
    );

    // garnish bursts outward
    if (curG.length)
      tl.to(
        curG,
        {
          x: (i: number) => sign * (70 + i * 24),
          y: (i: number) => (i % 2 ? -42 : 34),
          rotate: (i: number) => sign * (100 + i * 30),
          scale: 0.5,
          opacity: 0,
          duration: 0.42,
          ease: "power2.in",
          stagger: 0.02,
        },
        0.02,
      );

    // current plate tips out of focus
    tl.to(
      curPlate,
      {
        x: sign * -120,
        rotate: sign * -7,
        scale: 0.85,
        opacity: 0,
        filter: "blur(7px)",
        duration: 0.48,
        ease: "power2.in",
      },
      0.06,
    );

    // warm sauce ribbon sweeps across the scene
    tl.set(ribbon.current, { xPercent: -170, opacity: 1 }, 0.18);
    tl.to(ribbon.current, { xPercent: 170, duration: 0.52, ease: "power2.inOut" }, 0.22);
    tl.set(ribbon.current, { opacity: 0 }, 0.78);

    // background & accents shift to the next plate's palette
    tl.to(
      wrap.current,
      {
        "--stage-bg": d.bg,
        "--stage-accent": d.accent,
        duration: 0.7,
        ease: "power2.inOut",
      } as gsap.TweenVars,
      0.26,
    );

    // ground shadow dips while the plates cross
    if (shadow.current)
      tl.fromTo(
        shadow.current,
        { scaleX: 0.55, opacity: 0.12 },
        { scaleX: 1, opacity: 1, duration: 0.55, ease: "power2.out" },
        0.6,
      );

    // next plate swings in with a slight counter-tilt and settles
    tl.fromTo(
      nxPlate,
      { x: sign * 120, rotate: sign * 6, scale: 0.86, opacity: 0, filter: "blur(7px)" },
      {
        x: 0,
        rotate: 0,
        scale: 1,
        opacity: 1,
        filter: "blur(0px)",
        duration: 0.6,
        ease: "back.out(1.25)",
      },
      0.54,
    );

    // swap the text mid-sweep, then it returns
    tl.call(() => setIndex(nx), undefined, 0.5);
    tl.fromTo(
      [nameRef.current, descRef.current, priceRef.current],
      { y: 18, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.4,
        ease: "power3.out",
        stagger: 0.035,
      },
      0.58,
    );

    // next garnish set pops back in
    if (nxG.length)
      tl.fromTo(
        nxG,
        {
          x: sign * 46,
          y: 26,
          scale: 0,
          opacity: 0,
          rotate: (i: number) => (i % 2 ? 90 : -70),
        },
        {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          rotate: 0,
          duration: 0.45,
          ease: "back.out(2.4)",
          stagger: 0.045,
        },
        0.82,
      );
  };

  /* keep the latest handlers available to the keyboard listener without
     touching refs during render */
  const goRef = useRef(go);
  const serveRef = useRef(serve);
  useEffect(() => {
    goRef.current = go;
    serveRef.current = serve;
  });

  /* initial states + scroll-in reveal */
  useGSAP(
    () => {
      gsap.set(
        plates.current.filter(Boolean),
        { opacity: (i: number) => (i === 0 ? 1 : 0), scale: (i: number) => (i === 0 ? 1 : 0.9) },
      );
      garnishRefs.current.forEach((arr, li) =>
        arr.forEach((el) => el && gsap.set(el, { opacity: li === 0 ? 1 : 0, scale: li === 0 ? 1 : 0 })),
      );
      gsap.set(ribbon.current, { opacity: 0 });

      if (prefersReduced()) return;
      gsap.fromTo(
        "[data-stage-reveal]",
        { y: 46, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.09,
          scrollTrigger: { trigger: root.current, start: "top 70%" },
        },
      );
    },
    { scope: root },
  );

  /* keyboard: arrows work while the stage is in view */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        inView.current = e.isIntersecting;
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    const onKey = (e: KeyboardEvent) => {
      if (!inView.current) return;
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, select, [contenteditable]")) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goRef.current(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goRef.current(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      io.disconnect();
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  /* drag & touch gestures — plate tilts with the pull, the neighbour peeks in
     from the side, and release either flicks over or elastically settles back */
  const onPointerDown = (e: React.PointerEvent) => {
    if (anim.current) return;
    if ((e.target as HTMLElement).closest("button, a")) return;
    drag.current = {
      active: true,
      startX: e.clientX,
      vx: 0,
      lastX: e.clientX,
      lastT: performance.now(),
    };
    resetServe();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d?.active) return;
    const dx = e.clientX - d.startX;
    const now = performance.now();
    d.vx = (e.clientX - d.lastX) / Math.max(1, now - d.lastT);
    d.lastX = e.clientX;
    d.lastT = now;
    const cur = indexRef.current;
    const plate = plates.current[cur];
    const stageW = plate?.parentElement?.clientWidth ?? 400;
    const fx = !prefersReduced();
    if (plate)
      gsap.set(plate, {
        x: dx * 0.35,
        rotate: fx ? gsap.utils.clamp(-8, 8, dx * 0.05) : 0,
      });
    (garnishRefs.current[cur] ?? []).forEach((el, i) => {
      if (el)
        gsap.set(el, {
          x: dx * (0.5 + i * 0.06),
          rotate: fx ? gsap.utils.clamp(-16, 16, dx * 0.07) : 0,
        });
    });
    if (!fx) return;
    /* neighbour preview — dragging left reveals the next plate, right the previous */
    const prog = gsap.utils.clamp(-1, 1, -dx / (stageW * 0.55));
    const nx = (cur + 1) % N;
    const pv = (cur - 1 + N) % N;
    const nxPlate = plates.current[nx];
    const pvPlate = plates.current[pv];
    if (prog > 0 && nxPlate && nx !== cur)
      gsap.set(nxPlate, { x: 110 * (1 - prog), opacity: prog * 0.4 });
    else if (prog < 0 && pvPlate && pv !== cur)
      gsap.set(pvPlate, { x: -110 * (1 + prog), opacity: -prog * 0.4 });
  };

  const clearPeek = (cur: number) => {
    [(cur + 1) % N, (cur - 1 + N) % N].forEach((i) => {
      const p = plates.current[i];
      if (p && i !== cur) gsap.to(p, { opacity: 0, duration: 0.22 });
    });
  };

  const endDrag = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d?.active) return;
    d.active = false;
    drag.current = null;
    const dx = e.clientX - d.startX;
    suppressClick.current = Math.abs(dx) > 8;
    const cur = indexRef.current;
    const stageW = plates.current[cur]?.parentElement?.clientWidth ?? 400;
    const settle = prefersReduced() ? "power3.out" : "elastic.out(1, 0.55)";
    const back = () => {
      const plate = plates.current[cur];
      if (plate) gsap.to(plate, { x: 0, rotate: 0, duration: 0.7, ease: settle });
      (garnishRefs.current[cur] ?? []).forEach((el) => {
        if (el) gsap.to(el, { x: 0, rotate: 0, duration: 0.7, ease: settle });
      });
      clearPeek(cur);
    };
    const thresh = Math.max(64, stageW * 0.16);
    if (dx < -thresh || d.vx < -0.45) go(1);
    else if (dx > thresh || d.vx > 0.45) go(-1);
    else back();
  };

  const dotStyle = (i: number): CSSProperties =>
    i === index
      ? { width: 34, background: "var(--stage-accent)" }
      : { width: 12, background: "rgba(33,23,17,0.22)" };

  return (
    <div
      ref={wrap}
      style={
        {
          "--stage-bg": FEATURED[0].bg,
          "--stage-accent": FEATURED[0].accent,
          background: "var(--stage-bg)",
        } as CSSProperties
      }
    >
      <section
        ref={root}
        id="plates"
        role="region"
        aria-roledescription="carousel"
        aria-label="Signature plates"
        tabIndex={0}
        data-cursor="Drag"
        className="relative cursor-grab select-none overflow-hidden py-14 pb-20 active:cursor-grabbing md:py-16 lg:flex lg:min-h-[calc(100vh-68px)] lg:flex-col lg:justify-center lg:py-4 lg:pb-10"
        style={{ touchAction: "pan-y" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div className="mx-auto w-full max-w-[92rem] px-5 md:px-10">
          <div data-stage-reveal className="flex items-end justify-between gap-6">
            <SectionLabel index="02">Signature plates</SectionLabel>
            <p className="hidden max-w-[240px] text-right text-[10px] font-bold uppercase leading-relaxed tracking-[0.2em] text-ink/55 md:block">
              Visual concept — final dish photography pending
            </p>
          </div>

          <h3
            ref={nameRef}
            data-stage-reveal
            className="mt-4 text-center font-display text-[clamp(2.4rem,5vw,4.4rem)] font-semibold leading-[0.95] tracking-tight text-ink"
          >
            {active.name}
          </h3>

          {/* ------- the stage ------- */}
          <div
            data-stage-reveal
            className="relative mx-auto mt-3 aspect-square w-[min(84vw,50vh)] lg:mt-1 lg:w-[min(38vw,46vh)]"
          >
            {/* halo */}
            <div
              aria-hidden
              className="absolute left-[2%] top-[-2%] size-[88%] rounded-full opacity-[0.16]"
              style={{ background: "var(--stage-accent)" }}
            />
            {/* ground shadow */}
            <div
              ref={shadow}
              aria-hidden
              className="absolute bottom-[1%] left-[18%] h-[7%] w-[64%] rounded-[50%] bg-ink/25 blur-[6px]"
            />

            {/* serving fork + crumbs (repositioned per dish; rendered under the
                garnish layer so the leaf visibly rides on the tines) */}
            <div
              ref={forkAnchor}
              aria-hidden
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: "12%", top: "22%" }}
            >
              <div ref={forkInner} className="opacity-0">
                <div
                  style={{
                    transform: `translate(${forkFromLeft ? -6 : 6}%, 44%) rotate(${forkFromLeft ? -7 : 7}deg)`,
                  }}
                >
                  <div className="w-9 md:w-11">
                    <Fork />
                  </div>
                </div>
              </div>
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  ref={(el) => {
                    crumbRefs.current[i] = el;
                  }}
                  className="absolute left-1/2 top-1/2 block rounded-full opacity-0"
                  style={{
                    width: 5 + (i % 3) * 2.5,
                    height: 5 + (i % 3) * 2.5,
                    marginLeft: (i - 2) * 12,
                    marginTop: 12 + i * 4,
                    background: ["#6b4a3a", "#8a5a3a", "#4c8a5c", "#6b4a3a", "#8a5a3a"][i],
                  }}
                />
              ))}
            </div>

            {FEATURED.map((dish, li) => (
              <div key={dish.id} className="absolute inset-0">
                {/* plate */}
                <div
                  ref={(el) => {
                    plates.current[li] = el;
                  }}
                  className="absolute inset-[15%] will-change-transform overflow-hidden rounded-full border-[3px] border-ink bg-cream shadow-hard"
                  style={{ opacity: li === 0 ? 1 : 0 }}
                  onClick={() => {
                    if (suppressClick.current) {
                      suppressClick.current = false;
                      return;
                    }
                    if (!anim.current) serveRef.current();
                  }}
                  onDragStart={(e) => e.preventDefault()}
                >
                  <Image
                    src={dish.img}
                    alt={dish.alt}
                    fill
                    draggable={false}
                    sizes="(min-width: 1024px) 60vh, 84vw"
                    className="object-cover"
                  />
                </div>

                {/* garnish orbit */}
                {dish.garnish.map((g, gi) => (
                  <div
                    key={`${dish.id}-${g.kind}-${gi}`}
                    ref={(el) => {
                      garnishRefs.current[li][gi] = el;
                    }}
                    className="absolute"
                    style={{
                      left: `${g.x}%`,
                      top: `${g.y}%`,
                      opacity: li === 0 ? 1 : 0,
                    }}
                  >
                    <div className="-translate-x-1/2 -translate-y-1/2">
                      <div
                        className="motion-safe:animate-[float_5s_ease-in-out_infinite]"
                        style={{
                          animationDelay: `${gi * 0.7}s`,
                          animationDuration: `${4.6 + gi * 0.5}s`,
                        }}
                      >
                        <div
                          style={{
                            width: 34 + g.s * 16,
                            transform: `rotate(${g.r}deg)`,
                          }}
                        >
                          <Garnish kind={g.kind} />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}

            {/* serving fork moved above — renders under garnish layers */}
          </div>

          {/* dish copy */}
          <div
            data-stage-reveal
            className="mx-auto mt-5 flex max-w-xl flex-col items-center gap-3 text-center"
          >
            <p ref={descRef} className="text-sm leading-relaxed text-ink-2 md:text-base">
              {active.desc}
            </p>
            <div ref={priceRef} className="flex flex-wrap items-center justify-center gap-3">
              <span
                className="rounded-full border-2 border-ink px-5 py-1.5 font-display text-lg font-semibold shadow-hard-sm"
                style={{
                  background: "var(--stage-accent)",
                  color: inkOn(active.accent) ? "#211711" : "#f8f1e3",
                }}
              >
                ${active.price}
              </span>
              {active.tag && (
                <span className="-rotate-2 rounded-md border-2 border-ink bg-butter px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-ink">
                  {active.tag}
                </span>
              )}
            </div>
          </div>

          {/* controls */}
          <div data-stage-reveal className="mt-6 flex items-center justify-center gap-5">
            <button
              type="button"
              aria-label="Previous plate"
              onClick={() => go(-1)}
              className="grid size-12 place-items-center rounded-full border-2 border-ink bg-cream text-ink shadow-hard-sm transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <ArrowRight className="size-5 rotate-180" />
            </button>
            <div className="flex items-center gap-2.5">
              {FEATURED.map((d, i) => (
                <button
                  key={d.id}
                  type="button"
                  aria-label={`Show ${d.name}`}
                  aria-current={i === index}
                  onClick={() => go(i > index ? 1 : -1, i)}
                  className="h-3 rounded-full border-2 border-ink transition-all duration-300"
                  style={dotStyle(i)}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next plate"
              onClick={() => go(1)}
              className="grid size-12 place-items-center rounded-full border-2 border-ink bg-cream text-ink shadow-hard-sm transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <ArrowRight className="size-5" />
            </button>
          </div>

          <p
            data-stage-reveal
            className="mt-3 text-center text-[10px] font-semibold uppercase tracking-[0.24em] text-ink/50"
          >
            Drag the plate, tap the arrows, or use ← → keys
          </p>
          <p className="mt-1.5 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40 md:hidden">
            Visual concept — dish photography pending
          </p>

          <div className="sr-only" aria-live="polite">
            Plate {index + 1} of {N}: {active.name}, ${active.price}
          </div>
        </div>

        {/* warm sauce ribbon */}
        <div
          ref={ribbon}
          aria-hidden
          className="pointer-events-none absolute inset-x-[10%] top-[36%] z-30 h-[24%] -rotate-3 rounded-full bg-gradient-to-r from-tomato via-aperi to-butter opacity-0 blur-[2px]"
        />
      </section>

      <SauceWave band="var(--stage-bg)" fill="#211711" />
    </div>
  );
}
