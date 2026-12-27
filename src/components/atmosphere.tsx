"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, prefersReduced } from "@/lib/gsap";
import { SectionLabel, SauceWave, Star } from "./ui";

function ConceptChip({ children }: { children: string }) {
  return (
    <span className="absolute bottom-4 left-4 rounded-lg border-2 border-ink bg-cream px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
      {children} · concept
    </span>
  );
}

/** Restaurant atmosphere — warm light, natural textures, and clearly marked
 *  space reserved for the owner's real interior photography. */
export default function Atmosphere() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReduced()) return;
      gsap.fromTo(
        "[data-room-reveal]",
        { y: 54, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: root.current, start: "top 72%" },
        },
      );
    },
    { scope: root },
  );

  return (
    <>
      <SauceWave band="#2e4b34" fill="#f2b441" />
      <section
        ref={root}
        id="room"
        className="relative overflow-hidden py-20 text-ink md:py-28"
        style={{
          background:
            "radial-gradient(120% 90% at 50% -10%, #f8d07e 0%, #f2b441 48%, #e8a33d 100%)",
        }}
      >
        <div className="mx-auto max-w-[92rem] px-5 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div data-room-reveal>
              <SectionLabel index="06">The room</SectionLabel>
              <h2 className="mt-6 font-display text-[clamp(2.6rem,6vw,5.2rem)] font-semibold leading-[1.02] tracking-tight">
                Warm light, <em className="italic">good company.</em>
              </h2>
            </div>
            <p
              data-room-reveal
              className="max-w-sm text-sm leading-relaxed text-ink/75 md:text-base"
            >
              Two airy floors off Warren Street — a glowing bar downstairs,
              banquettes and big tables above. The kind of room that makes a
              Tuesday feel like an occasion.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-12">
            <figure
              data-room-reveal
              className="arch relative h-[46vh] overflow-hidden border-2 border-ink shadow-hard md:col-span-7 md:h-[58vh]"
            >
              <Image
                src="/images/interior.png"
                alt="Airy two-floor dining room with arched windows and green banquettes"
                fill
                draggable={false}
                sizes="(min-width: 768px) 58vw, 92vw"
                className="object-cover"
              />
              <ConceptChip>The dining room</ConceptChip>
            </figure>

            <div className="grid gap-6 md:col-span-5">
              <figure
                data-room-reveal
                className="relative h-[30vh] rotate-1 overflow-hidden rounded-3xl border-2 border-ink shadow-hard md:h-[27vh]"
              >
                <Image
                  src="/images/bar-interior.png"
                  alt="Warm candlelit bar corner with backlit bottles"
                  fill
                  draggable={false}
                  sizes="(min-width: 768px) 40vw, 92vw"
                  className="object-cover"
                />
                <ConceptChip>The bar</ConceptChip>
              </figure>

              <div
                data-room-reveal
                className="grid h-[30vh] -rotate-1 place-items-center rounded-3xl border-2 border-dashed border-ink/70 bg-cream/35 p-6 text-center md:h-[27vh]"
              >
                <div>
                  <Star className="mx-auto size-9 animate-[spin_9s_linear_infinite] text-tomato" />
                  <p className="mt-3 font-display text-2xl font-semibold">
                    Your photography here
                  </p>
                  <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.2em] text-ink/60">
                    dining room · bar · the team
                  </p>
                </div>
              </div>
            </div>

            <figure
              data-room-reveal
              className="relative h-[32vh] -rotate-1 overflow-hidden rounded-3xl border-2 border-ink shadow-hard md:col-span-12 md:h-[34vh]"
            >
              <Image
                src="/images/dining.png"
                alt="Friends reaching across a table full of shared Italian plates"
                fill
                draggable={false}
                sizes="92vw"
                className="object-cover"
              />
              <ConceptChip>Shared tables</ConceptChip>
            </figure>
          </div>

          <div
            data-room-reveal
            className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-y-2 border-ink py-5 text-[11px] font-bold uppercase tracking-[0.22em] md:text-xs"
          >
            <span>Two floors of dining</span>
            <span className="text-tomato-deep">
              Private events — 110 seated / 175 standing
            </span>
            <span>22 Warren St · Tribeca</span>
          </div>

          <p
            data-room-reveal
            className="mt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/50"
          >
            Interior visuals are AI-generated concept imagery — final room
            photography to be supplied by the restaurant.
          </p>
        </div>
      </section>
    </>
  );
}
