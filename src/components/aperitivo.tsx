"use client";

import { useEffect, useRef } from "react";
import { COCKTAILS } from "@/lib/menu";
import { gsap, useGSAP, prefersReduced } from "@/lib/gsap";
import { Star, Zig, ArrowRight } from "./ui";
import { useLenisPrevent } from "./smooth-scroll";

export default function Aperitivo() {
  const root = useRef<HTMLElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const stepRef = useRef<(dir: number) => void>(() => {});

  /* the strip natively scrolls only below lg — the Lenis prevention attribute
     must exist exactly there, otherwise desktop wheel scrolls glitch */
  useLenisPrevent(row);

  /* ---------- desktop: pointer-drag carousel with glide, tilt & snap ---------- */
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const track = row.current;
        const wrap = track?.parentElement as HTMLElement | null;
        if (!track || !wrap) return;

        const reduced = prefersReduced();
        let x = 0;
        let glide: gsap.core.Tween | null = null;
        let idle: ReturnType<typeof setTimeout> | null = null;
        let tilt: gsap.core.Tween | null = null;
        let vel = 0;

        gsap.set(track, { willChange: "transform" });
        const cards = () => Array.from(track.children) as HTMLElement[];
        const bounds = () => ({
          min: Math.min(0, wrap.clientWidth - track.scrollWidth - 48),
          max: 0,
        });
        const snaps = () => {
          const { min, max } = bounds();
          const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
          return cards().map((c) =>
            gsap.utils.clamp(min, max, -(c.offsetLeft - pad)),
          );
        };
        const nearest = () => {
          const sn = snaps();
          let best = 0;
          sn.forEach((s, i) => {
            if (Math.abs(s - x) < Math.abs(sn[best] - x)) best = i;
          });
          return best;
        };

        const setX = (nx: number) => {
          x = nx;
          gsap.set(track, { x });
        };
        /* soft resistance past either edge */
        const rubber = (nx: number) => {
          const { min, max } = bounds();
          if (nx > max) return max + (nx - max) * 0.35;
          if (nx < min) return min + (nx - min) * 0.35;
          return nx;
        };
        const stop = () => {
          glide?.kill();
          glide = null;
          if (idle) clearTimeout(idle);
          idle = null;
        };
        const glideTo = (target: number, dur?: number, ease?: string) => {
          stop();
          const state = { v: x };
          glide = gsap.to(state, {
            v: target,
            duration:
              dur ?? gsap.utils.clamp(0.35, 0.9, Math.abs(target - x) / 900),
            ease: ease ?? "power3.out",
            onUpdate: () => setX(state.v),
          });
        };
        /* settle on a card: +1 next, -1 previous, 0 nearest — `origin` is the
           card the gesture started from */
        const settle = (dir = 0, origin = nearest()) => {
          const sn = snaps();
          const idx = gsap.utils.clamp(0, sn.length - 1, origin + dir);
          glideTo(sn[idx]);
        };
        const setTilt = (v: number) => {
          if (reduced) return;
          gsap.set(cards(), { rotate: gsap.utils.clamp(-4.5, 4.5, v * -2.4) });
        };
        const untilt = () => {
          if (reduced) return;
          tilt?.kill();
          tilt = gsap.to(cards(), {
            rotate: 0,
            duration: 0.7,
            ease: "elastic.out(1, 0.55)",
          });
        };
        /* first interaction snaps any half-run entrance reveal to its end */
        const arm = () => {
          const c = cards();
          gsap.killTweensOf(c);
          gsap.set(c, { clearProps: "transform,opacity" });
        };

        let d: {
          startX: number;
          base: number;
          origin: number;
          lastX: number;
          lastT: number;
          vx: number;
        } | null = null;

        const down = (e: PointerEvent) => {
          if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
          if (e.button !== 0) return;
          stop();
          arm();
          d = {
            startX: e.clientX,
            base: x,
            origin: nearest(),
            lastX: e.clientX,
            lastT: performance.now(),
            vx: 0,
          };
          track.setPointerCapture(e.pointerId);
        };
        const move = (e: PointerEvent) => {
          if (!d) return;
          const now = performance.now();
          d.vx = (e.clientX - d.lastX) / Math.max(1, now - d.lastT);
          d.lastX = e.clientX;
          d.lastT = now;
          vel += (d.vx - vel) * 0.3;
          setX(rubber(d.base + (e.clientX - d.startX)));
          setTilt(vel);
        };
        const up = () => {
          if (!d) return;
          const dxTotal = x - d.base;
          const v = d.vx;
          const o = d.origin;
          const { min, max } = bounds();
          d = null;
          untilt();
          /* rubber-band release springs back into range */
          if (x > max || x < min) {
            glideTo(
              gsap.utils.clamp(min, max, x),
              0.9,
              reduced ? "power3.out" : "elastic.out(1, 0.62)",
            );
            return;
          }
          const step = Math.abs(snaps()[1] - snaps()[0]) || 300;
          if (v < -0.45) settle(1, o); /* fast flick — one card */
          else if (v > 0.45) settle(-1, o);
          /* otherwise the drag maps proportionally onto card steps */
          else settle(Math.round(-dxTotal / step), o);
        };

        /* trackpad: horizontal wheel nudges the strip, then snaps */
        const onWheel = (e: WheelEvent) => {
          if (e.ctrlKey) return;
          if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
          e.preventDefault();
          stop();
          arm();
          setX(rubber(x + e.deltaX));
          if (idle) clearTimeout(idle);
          idle = setTimeout(() => settle(0), 150);
        };

        track.addEventListener("pointerdown", down);
        track.addEventListener("pointermove", move);
        track.addEventListener("pointerup", up);
        track.addEventListener("pointercancel", up);
        track.addEventListener("wheel", onWheel, { passive: false });

        stepRef.current = (dir: number) => {
          stop();
          arm();
          settle(dir);
        };

        return () => {
          stop();
          tilt?.kill();
          track.removeEventListener("pointerdown", down);
          track.removeEventListener("pointermove", move);
          track.removeEventListener("pointerup", up);
          track.removeEventListener("pointercancel", up);
          track.removeEventListener("wheel", onWheel);
          stepRef.current = () => {};
        };
      });
    },
    { scope: root },
  );

  /* keyboard: arrows browse the strip while the section is in view */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let inView = false;
    const io = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    const onKey = (e: KeyboardEvent) => {
      if (!inView) return;
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, select, [contenteditable]")) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        stepRef.current(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepRef.current(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      io.disconnect();
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useGSAP(
    () => {
      if (prefersReduced()) return;
      gsap.fromTo(
        "[data-aper-head]",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.09,
          scrollTrigger: { trigger: root.current, start: "top 72%" },
        },
      );
      gsap.fromTo(
        "[data-cocktail]",
        { y: 90, opacity: 0, rotate: (i: number) => (i % 2 ? 2.5 : -2.5) },
        {
          y: 0,
          opacity: 1,
          rotate: 0,
          duration: 0.85,
          ease: "expo.out",
          stagger: 0.07,
          scrollTrigger: { trigger: row.current, start: "top 88%" },
        },
      );
    },
    { scope: root },
  );

  return (
    <>
      <Zig bgClass="bg-ink" fill="#ee7b30" />
      <section
        ref={root}
        id="aperitivo"
        className="relative overflow-hidden bg-aperi pb-24 pt-14 text-ink md:pt-20 md:pb-32"
      >
        <Star className="absolute right-[7%] top-[9%] size-14 animate-[spin_14s_linear_infinite] text-cream/50 md:size-20" />

        <div className="mx-auto max-w-[92rem] px-5 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div data-aper-head className="max-w-2xl">
              <span className="inline-flex items-center gap-2.5 rounded-full border-2 border-ink bg-ink px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-cream">
                <Star className="size-3.5 text-butter" />
                03 — Aperitivo Hour
              </span>
              <h2 className="mt-6 font-display text-[clamp(2.5rem,5.8vw,5rem)] font-semibold leading-[1.02] tracking-tight">
                Too early for <em className="italic">aperitivo?</em>
              </h2>
            </div>
            <p
              data-aper-head
              className="max-w-xs text-sm font-medium leading-relaxed md:text-base"
            >
              Never. Monday–Friday, 4–6 PM at the bar — $14 cocktails and the
              best bar bites around.
            </p>
          </div>

          <div data-aper-head className="mt-8 flex flex-wrap gap-3">
            {[
              "Mon – Fri",
              "4 – 6 PM",
              "$14 cocktails",
              "bar bites",
              "walk-ins welcome",
            ].map((t) => (
              <span
                key={t}
                className="rounded-full border-2 border-ink bg-cream px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="relative mt-12" data-cursor="Drag">
          <div className="lg:overflow-hidden">
            <div
              ref={row}
              className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto px-[5vw] pb-4 pt-6 lg:w-max lg:cursor-grab lg:select-none lg:active:cursor-grabbing lg:snap-none lg:overflow-visible lg:pb-8"
            >
              {COCKTAILS.map((c) => (
                <article
                  key={c.name}
                  data-cocktail
                  className="w-[240px] shrink-0 snap-start rounded-3xl border-2 border-ink bg-cream p-3 pb-5 shadow-hard md:w-[280px]"
                >
                  <div className="relative aspect-square overflow-hidden rounded-2xl border-2 border-ink">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={c.img}
                      alt={`${c.name} cocktail`}
                      loading="lazy"
                      draggable={false}
                      className="size-full object-cover"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-2 px-2">
                    <h3 className="font-display text-xl md:text-2xl">
                      {c.name}
                    </h3>
                    <span className="text-lg font-bold">${c.price}</span>
                  </div>
                  <p className="mt-1.5 px-2 text-xs leading-relaxed text-ink-2">
                    {c.desc}
                  </p>
                </article>
              ))}
              <div className="flex w-[220px] shrink-0 snap-start items-center justify-center">
                <p className="-rotate-3 text-center font-display text-2xl italic leading-snug">
                  …and more <br /> at the bar
                </p>
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-center gap-4">
            <button
              type="button"
              aria-label="Previous cocktails"
              onClick={() => stepRef.current(-1)}
              className="hidden size-11 place-items-center rounded-full border-2 border-ink bg-cream text-ink shadow-hard-sm transition-transform hover:-translate-y-0.5 active:translate-y-0 lg:grid"
            >
              <ArrowRight className="size-5 rotate-180" />
            </button>
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-ink/70">
              drag the cocktails
            </p>
            <button
              type="button"
              aria-label="Next cocktails"
              onClick={() => stepRef.current(1)}
              className="hidden size-11 place-items-center rounded-full border-2 border-ink bg-cream text-ink shadow-hard-sm transition-transform hover:-translate-y-0.5 active:translate-y-0 lg:grid"
            >
              <ArrowRight className="size-5" />
            </button>
          </div>
          <p className="mt-2 hidden text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/45 lg:block">
            drag, trackpad, ← → keys, or the arrows
          </p>
        </div>
      </section>
    </>
  );
}
