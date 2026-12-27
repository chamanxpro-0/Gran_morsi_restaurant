"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, prefersReduced } from "@/lib/gsap";
import { useScrollTo } from "./smooth-scroll";
import { ArrowDown, ArrowRight, Magnetic, Star } from "./ui";

export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const imgWrap = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLDivElement>(null);
  const badge = useRef<HTMLDivElement>(null);
  const sticker = useRef<HTMLDivElement>(null);
  const scrollTo = useScrollTo();

  // set initial hidden states at mount (behind the preloader)
  useGSAP(
    () => {
      if (prefersReduced()) return;
      gsap.set("[data-hero-line]", { yPercent: 115 });
      gsap.set("[data-hero-fade]", { opacity: 0, y: 26 });
      gsap.set(imgWrap.current, { clipPath: "inset(100% 0% 0% 0%)" });
      gsap.set(img.current, { scale: 1.4 });
      gsap.set([badge.current, sticker.current], { scale: 0 });
    },
    { scope: root },
  );

  // intro after preloader
  useGSAP(
    () => {
      if (!ready || prefersReduced()) return;
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.to("[data-hero-line]", { yPercent: 0, duration: 1.15, stagger: 0.1 })
        .to(
          "[data-hero-fade]",
          { opacity: 1, y: 0, duration: 0.85, stagger: 0.09 },
          "-=0.7",
        )
        .to(
          imgWrap.current,
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.25,
            ease: "expo.inOut",
          },
          0.05,
        )
        .to(img.current, { scale: 1, duration: 1.8 }, 0.05)
        .to(
          badge.current,
          { scale: 1, rotate: 0, duration: 0.9, ease: "back.out(1.6)" },
          "-=1.1",
        )
        .to(
          sticker.current,
          { scale: 1, duration: 0.7, ease: "back.out(2)" },
          "-=0.75",
        );
    },
    { scope: root, dependencies: [ready] },
  );

  // scroll parallax
  useGSAP(
    () => {
      if (prefersReduced()) return;
      gsap.to(img.current, {
        yPercent: 13,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to("[data-shape]", {
        y: (i: number) => (i % 2 === 0 ? -64 : -28),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="top"
      className="relative overflow-hidden bg-cream pb-14 pt-28 md:pt-36 lg:pb-20"
    >
      {/* floating shapes */}
      <Star
        data-shape
        className="absolute left-[52%] top-[34%] hidden size-10 animate-[spin_12s_linear_infinite] text-tomato md:block lg:size-12"
      />
      <div
        data-shape
        className="absolute right-[6%] top-[11%] size-20 rounded-full bg-butter md:size-28"
      />
      <div
        data-shape
        className="absolute bottom-[16%] left-[42%] hidden size-14 rounded-full border-2 border-ink/15 lg:block"
      />

      <div className="mx-auto grid max-w-[92rem] grid-cols-1 items-center gap-16 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p
            data-hero-fade
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border-2 border-ink bg-cream px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em]"
          >
            <span className="size-2 rounded-full bg-tomato animate-[pulse-dot_2s_ease-in-out_infinite]" />
            Modern Italian — Tribeca, NYC
          </p>

          <h1 className="font-display text-[clamp(3.1rem,10vw,9rem)] font-semibold uppercase leading-[0.95] tracking-[-0.01em]">
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block">
                Come
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block">
                hungry.
              </span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span data-hero-line className="block">
                Leave{" "}
                <em className="font-medium italic text-tomato">family.</em>
              </span>
            </span>
          </h1>

          <p
            data-hero-fade
            className="mt-7 max-w-md text-base leading-relaxed text-ink-2 md:text-lg"
          >
            Handcrafted pasta, brick-oven pizza and creative cocktails — served
            family-style in an airy, two-floor corner of Tribeca.
          </p>

          <div
            data-hero-fade
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a
                href="#reserve"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#reserve");
                }}
                className="group inline-flex items-center gap-3 rounded-full border-2 border-ink bg-tomato px-7 py-3.5 text-sm font-bold uppercase tracking-[0.14em] text-cream shadow-hard transition-transform duration-200 hover:-translate-y-1"
              >
                Reserve a table
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#menu");
              }}
              className="group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] underline decoration-tomato decoration-2 underline-offset-8 transition-colors hover:text-tomato"
            >
              Browse the menu
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-1" />
            </a>
          </div>

          <div
            data-hero-fade
            className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-3 text-[11px] font-bold uppercase tracking-[0.18em] text-ink-2 md:text-xs"
          >
            <span className="flex items-center gap-2">
              <Star className="size-3.5 text-tomato" />
              Aperitivo M–F 4–6 PM
            </span>
            <span className="flex items-center gap-2">
              <Star className="size-3.5 text-tomato" />
              Dinner nightly
            </span>
            <span className="flex items-center gap-2">
              <Star className="size-3.5 text-tomato" />
              22 Warren St
            </span>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div
            ref={imgWrap}
            data-cursor="Ciao!"
            className="arch relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden border-2 border-ink shadow-hard lg:max-w-none"
          >
            <div ref={img} className="absolute inset-x-0 -inset-y-[14%]">
              <Image
                src="/images/hero-table.png"
                alt="A long Italian table covered in shared plates — pasta, pizza, burrata and spritzes"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* rotating badge */}
          <div
            ref={badge}
            className="absolute -right-3 -top-8 z-10 size-28 md:-right-8 md:size-36"
          >
            <div className="absolute inset-0 rounded-full border-2 border-ink bg-butter shadow-hard-sm" />
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 size-full animate-[spin_16s_linear_infinite]"
              aria-hidden
            >
              <defs>
                <path
                  id="badge-circle"
                  d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0"
                />
              </defs>
              <text className="fill-ink text-[8px] font-bold uppercase tracking-[0.2em]">
                <textPath href="#badge-circle">
                  Gran Morsi · Big Bites · Tribeca · 22 Warren St ·
                </textPath>
              </text>
            </svg>
            <Star className="absolute inset-0 m-auto size-6 text-tomato" />
          </div>

          {/* sticker */}
          <div
            ref={sticker}
            className="absolute -bottom-7 -left-2 max-w-[15rem] -rotate-6 rounded-xl border-2 border-ink bg-butter px-4 py-3 shadow-hard md:-left-8"
          >
            <p className="text-[11px] font-bold uppercase leading-snug tracking-[0.12em]">
              Polpette that Beat Bobby Flay
            </p>
          </div>
        </div>
      </div>

      <div
        data-hero-fade
        className="mx-auto mt-16 flex max-w-[92rem] items-center gap-3 px-5 text-[10px] font-bold uppercase tracking-[0.3em] text-ink-2 md:px-10"
      >
        <span className="h-px w-10 bg-ink/30" />
        Scroll for the good stuff
      </div>
    </section>
  );
}
