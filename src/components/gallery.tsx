"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { GALLERY } from "@/lib/menu";
import { gsap, useGSAP } from "@/lib/gsap";
import { SectionLabel, SauceWave, ArrowRight, Star } from "./ui";
import { useScrollTo, useLenis, useLenisPrevent } from "./smooth-scroll";

export default function Gallery() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const inView = useRef(false);
  const scrollTo = useScrollTo();
  const lenisRef = useLenis();

  /* native swipe below lg; on desktop the pinned track is transform-driven,
     so the Lenis prevention attribute must be absent for smooth wheel */
  useLenisPrevent(track);

  /* keyboard: arrows browse the gallery while it is in view */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        inView.current = e.isIntersecting;
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    const onKey = (e: KeyboardEvent) => {
      if (!inView.current) return;
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, select, [contenteditable]")) return;
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const dir = e.key === "ArrowRight" ? 1 : -1;
      if (window.matchMedia("(min-width: 1024px)").matches) {
        const y = window.scrollY + window.innerHeight * 0.65 * dir;
        if (lenisRef?.current) lenisRef.current.scrollTo(y, { duration: 0.9 });
        else window.scrollTo({ top: y, behavior: "smooth" });
      } else {
        track.current?.scrollBy({
          left: dir * track.current.clientWidth * 0.75,
          behavior: "smooth",
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      io.disconnect();
      window.removeEventListener("keydown", onKey);
    };
  }, [lenisRef]);

  // desktop: pinned horizontal scroll driven by vertical scroll
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const t = track.current;
          const wrap = root.current;
          if (!t || !wrap) return;
          const distance = () =>
            Math.max(0, t.scrollWidth - window.innerWidth + 120);
          const tween = gsap.to(t, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: wrap,
              start: "top top",
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (bar.current)
                  gsap.set(bar.current, { scaleX: self.progress });
              },
            },
          });
          return () => {
            tween.scrollTrigger?.kill();
            tween.kill();
            gsap.set(t, { x: 0 });
          };
        },
      );
    },
    { scope: root },
  );

  return (
    <>
      <SauceWave band="#211711" fill="#2e4b34" />
      <section
        ref={root}
        id="gallery"
        data-cursor="Scroll"
        className="relative bg-basil text-cream lg:h-screen lg:overflow-hidden"
      >
        <div
          ref={track}
          className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 py-20 md:px-10 md:py-24 lg:h-screen lg:snap-none lg:items-center lg:gap-10 lg:overflow-visible lg:px-[6vw] lg:py-0"
        >
          <div className="flex w-[78vw] shrink-0 snap-start flex-col justify-center md:w-[44vw] lg:w-[30vw] lg:snap-none">
            <SectionLabel index="05" dark>
              Featured plates
            </SectionLabel>
            <h2 className="mt-6 font-display text-[clamp(2.4rem,5vw,4.4rem)] font-semibold leading-[1.03] tracking-tight">
              The plates &amp; <em className="italic text-butter">the party.</em>
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/75 md:text-base">
              Six reasons to cancel your other dinner plans — pick a favorite,
              then come argue over the last slice.
            </p>
            <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.3em] text-butter">
              keep scrolling →
            </p>
          </div>

          {GALLERY.map((g, i) => (
            <figure
              key={g.img}
              className={`group relative h-[52vh] w-[80vw] shrink-0 snap-center overflow-hidden border-2 border-cream/85 md:w-[44vw] lg:w-[32vw] ${
                i % 2 ? "lg:-rotate-1 lg:translate-y-10" : "lg:rotate-1 lg:-translate-y-6"
              } ${i === 1 ? "arch" : "rounded-3xl"}`}
            >
              <Image
                src={g.img}
                alt={g.alt}
                fill
                sizes="(min-width: 1024px) 32vw, 85vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute bottom-4 left-4 -rotate-2 rounded-lg border-2 border-ink bg-cream px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
                {g.caption}
              </figcaption>
            </figure>
          ))}

          <div className="flex w-[78vw] shrink-0 snap-end flex-col items-start justify-center md:w-[40vw] lg:w-[30vw] lg:snap-none">
            <Star className="size-10 animate-[spin_10s_linear_infinite] text-butter" />
            <h3 className="mt-6 font-display text-[clamp(2rem,4vw,3.6rem)] font-semibold leading-tight">
              This could be <em className="italic text-butter">your table.</em>
            </h3>
            <a
              href="#reserve"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#reserve");
              }}
              className="group mt-8 inline-flex items-center gap-3 rounded-full border-2 border-cream bg-tomato px-7 py-3.5 text-sm font-bold uppercase tracking-[0.14em] text-cream transition-transform hover:-translate-y-1"
            >
              Reserve a table
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 hidden h-1.5 w-44 -translate-x-1/2 overflow-hidden rounded-full bg-cream/20 lg:block">
          <div
            ref={bar}
            className="h-full w-full origin-left scale-x-0 rounded-full bg-butter"
          />
        </div>
        <p className="absolute bottom-14 left-1/2 hidden -translate-x-1/2 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.18em] text-cream/50 lg:block">
          Plating shown as visual concept · dishes &amp; prices from the current
          menu — use ← → keys
        </p>
        <p className="px-5 pb-8 pt-2 text-center text-[10px] font-semibold uppercase tracking-[0.18em] text-cream/50 lg:hidden">
          Plating shown as visual concept · dishes &amp; prices from the current
          menu
        </p>

        {/* restrained floating details */}
        <span
          aria-hidden
          className="absolute left-[6%] top-[16%] hidden size-6 rounded-full bg-butter/30 motion-safe:animate-[float_7s_ease-in-out_infinite] lg:block"
        />
        <span
          aria-hidden
          className="absolute bottom-[24%] right-[8%] hidden size-4 rounded-full bg-tomato/50 motion-safe:animate-[float_6s_ease-in-out_infinite] lg:block"
          style={{ animationDelay: "1.4s" }}
        />
      </section>
    </>
  );
}
