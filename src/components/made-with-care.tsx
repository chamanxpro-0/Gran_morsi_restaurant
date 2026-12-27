"use client";

import { useRef } from "react";
import Image from "next/image";
import { CARE_STEPS } from "@/lib/menu";
import { gsap, useGSAP, prefersReduced } from "@/lib/gsap";
import { SectionLabel, Zig } from "./ui";

/** Scroll-driven preparation story. Pinned & scrubbed on desktop — scrolling
 *  forward advances the sequence, scrolling back reverses it, and it pauses
 *  whenever scrolling stops. Heading is editable via the `heading` prop. */
export default function MadeWithCare({
  heading = "Made ",
  headingAccent = "with care.",
}: {
  heading?: string;
  headingAccent?: string;
}) {
  const root = useRef<HTMLElement>(null);
  const visuals = useRef<(HTMLDivElement | null)[]>([]);
  const texts = useRef<(HTMLDivElement | null)[]>([]);
  const dots = useRef<(HTMLSpanElement | null)[]>([]);
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      /* desktop: pinned, scrubbed sequence */
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const tl = gsap.timeline({
            defaults: { ease: "power2.inOut" },
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "+=2400",
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              onUpdate: (self) => {
                if (bar.current)
                  gsap.set(bar.current, { scaleX: self.progress });
              },
            },
          });
          CARE_STEPS.forEach((_, i) => {
            if (i === 0) return;
            const t = i * 2;
            tl.to(visuals.current[i - 1], {
              opacity: 0,
              scale: 1.07,
              duration: 0.8,
            })
              .fromTo(
                visuals.current[i],
                { opacity: 0, scale: 1.1 },
                { opacity: 1, scale: 1, duration: 0.85 },
                t + 0.15,
              )
              .to(texts.current[i - 1], { opacity: 0, y: -30, duration: 0.5 }, t)
              .fromTo(
                texts.current[i],
                { opacity: 0, y: 34 },
                { opacity: 1, y: 0, duration: 0.7 },
                t + 0.2,
              )
              .to(
                dots.current[i - 1],
                {
                  backgroundColor: "rgba(248,241,227,0.25)",
                  scale: 1,
                  duration: 0.3,
                },
                t,
              )
              .to(
                dots.current[i],
                { backgroundColor: "#f2b441", scale: 1.4, duration: 0.3 },
                t + 0.3,
              );
          });
          return () => {
            tl.scrollTrigger?.kill();
            tl.kill();
          };
        },
      );

      /* mobile / reduced motion: simple step reveals, no pin */
      mm.add("(max-width: 1023px), (prefers-reduced-motion: reduce)", () => {
        if (prefersReduced()) return;
        gsap.utils.toArray<HTMLElement>("[data-care-step]").forEach((el) => {
          gsap.fromTo(
            el,
            { y: 48, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "expo.out",
              scrollTrigger: { trigger: el, start: "top 82%" },
            },
          );
        });
      });
    },
    { scope: root },
  );

  const dotStyle = (i: number) => ({
    backgroundColor: i === 0 ? "#f2b441" : "rgba(248,241,227,0.25)",
    transform: i === 0 ? "scale(1.4)" : "scale(1)",
  });

  return (
    <>
      <Zig bgClass="bg-aperi" fill="#211711" />
      <section
        ref={root}
        id="care"
        className="relative overflow-hidden bg-ink text-cream lg:h-screen"
      >
        {/* giant background word */}
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-10 right-0 select-none font-display text-[30vw] font-semibold uppercase leading-none text-stroke-cream opacity-[0.07] lg:text-[22vw]"
        >
          Care
        </span>

        <div className="relative mx-auto w-full max-w-[92rem] px-5 py-24 md:px-10 lg:flex lg:h-full lg:flex-col lg:justify-center lg:py-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionLabel index="04" dark>
                From market to table
              </SectionLabel>
              <h2 className="mt-6 font-display text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[1.02] tracking-tight">
                {heading}
                <em className="italic text-butter">{headingAccent}</em>
              </h2>
            </div>
            <div className="hidden items-center gap-3 pb-3 lg:flex">
              {CARE_STEPS.map((s, i) => (
                <span
                  key={s.n}
                  ref={(el) => {
                    dots.current[i] = el;
                  }}
                  className="block h-3.5 w-3.5 rounded-full border-2 border-cream/80"
                  style={dotStyle(i)}
                />
              ))}
              <span className="ml-2 font-display text-lg italic text-cream/60">
                scroll to plate it
              </span>
            </div>
          </div>

          <div className="mt-8 hidden h-1 w-full overflow-hidden rounded-full bg-cream/15 lg:block">
            <div
              ref={bar}
              className="h-full w-full origin-left scale-x-0 rounded-full bg-butter"
            />
          </div>

          {/* ---- desktop pinned layout ---- */}
          <div className="mt-10 hidden grid-cols-2 items-center gap-16 lg:grid">
            <div className="relative h-[54vh]">
              {CARE_STEPS.map((s, i) => (
                <div
                  key={s.n}
                  ref={(el) => {
                    visuals.current[i] = el;
                  }}
                  className="absolute inset-0 overflow-hidden rounded-3xl border-2 border-cream/85 shadow-hard-cream"
                  style={{ opacity: i === 0 ? 1 : 0 }}
                >
                  <Image
                    src={s.img}
                    alt={s.alt}
                    fill
                    draggable={false}
                    sizes="45vw"
                    className="object-cover"
                  />
                  <span className="absolute bottom-4 left-4 rounded-lg border-2 border-ink bg-cream px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
                    Concept imagery
                  </span>
                </div>
              ))}
            </div>
            <div className="relative h-[54vh]">
              {CARE_STEPS.map((s, i) => (
                <div
                  key={s.n}
                  ref={(el) => {
                    texts.current[i] = el;
                  }}
                  className={i === 0 ? "relative" : "absolute inset-0"}
                  style={{ opacity: i === 0 ? 1 : 0 }}
                >
                  <span className="font-display text-8xl font-semibold leading-none text-stroke-cream">
                    {s.n}
                  </span>
                  <h3 className="mt-5 font-display text-4xl font-medium">
                    {s.title}
                  </h3>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/70 md:text-base">
                    {s.copy}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ---- mobile / reduced layout ---- */}
          <div className="mt-12 flex flex-col gap-16 lg:hidden">
            {CARE_STEPS.map((s) => (
              <div key={s.n} data-care-step>
                <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border-2 border-cream/85">
                  <Image
                    src={s.img}
                    alt={s.alt}
                    fill
                    draggable={false}
                    sizes="92vw"
                    className="object-cover"
                  />
                  <span className="absolute bottom-4 left-4 rounded-lg border-2 border-ink bg-cream px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
                    Concept imagery
                  </span>
                </div>
                <div className="mt-5 flex items-baseline gap-4">
                  <span className="font-display text-6xl font-semibold leading-none text-stroke-cream">
                    {s.n}
                  </span>
                  <h3 className="font-display text-2xl font-medium">
                    {s.title}
                  </h3>
                </div>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-cream/70">
                  {s.copy}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-12 text-[10px] font-semibold uppercase tracking-[0.2em] text-cream/45">
            Concept imagery &amp; copy — a visual direction for the story we&rsquo;d
            tell, not documented kitchen practice.
          </p>
        </div>
      </section>
    </>
  );
}
