"use client";

import { useRef } from "react";
import { SITE } from "@/lib/site";
import { gsap, useGSAP, prefersReduced } from "@/lib/gsap";
import { SectionLabel, Zig, Star, ArrowRight } from "./ui";

export default function Visit() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReduced()) return;
      gsap.fromTo(
        "[data-visit]",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.12,
          scrollTrigger: { trigger: root.current, start: "top 74%" },
        },
      );
    },
    { scope: root },
  );

  return (
    <>
      <Zig bgClass="bg-butter" fill="#211711" />
      <section
        ref={root}
        id="visit"
        className="bg-ink pb-28 pt-14 text-cream md:pt-20"
      >
        <div className="mx-auto max-w-[92rem] px-5 md:px-10">
          <SectionLabel index="08" dark>
            Find Us
          </SectionLabel>

          <div className="mt-12 grid gap-14 lg:grid-cols-2 lg:gap-20">
            <div data-visit>
              <h2 className="font-display text-[clamp(2.4rem,5vw,4.4rem)] font-semibold leading-[1.04] tracking-tight">
                Find your way to{" "}
                <em className="italic text-butter">the table.</em>
              </h2>
              <address className="mt-8 font-display text-2xl not-italic leading-snug md:text-4xl">
                22 Warren Street
                <br />
                Tribeca, New York, NY 10007
              </address>

              <div className="mt-9 flex flex-wrap gap-3.5">
                <a
                  href={SITE.links.directions}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-full border-2 border-cream bg-tomato px-6 py-3 text-[12px] font-bold uppercase tracking-[0.14em] text-cream transition-transform hover:-translate-y-0.5"
                >
                  Get directions
                  <ArrowRight className="size-4 -rotate-45 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center rounded-full border-2 border-cream/40 px-6 py-3 text-[12px] font-bold uppercase tracking-[0.14em] text-cream transition-colors hover:border-cream"
                >
                  Call {SITE.phonePretty}
                </a>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center rounded-full border-2 border-cream/40 px-6 py-3 text-[12px] font-bold uppercase tracking-[0.14em] text-cream transition-colors hover:border-cream"
                >
                  {SITE.email}
                </a>
              </div>

              <p className="mt-12 text-[11px] font-bold uppercase tracking-[0.24em] text-cream/60">
                Getting here
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {SITE.transit.map((t) => (
                  <span
                    key={t.line}
                    className="rounded-full border-2 border-cream/25 px-4 py-2 text-xs"
                  >
                    <b className="text-butter">{t.line}</b>{" "}
                    <span className="text-cream/70">{t.stop}</span>
                  </span>
                ))}
              </div>
            </div>

            <div data-visit>
              <div className="rotate-[1deg] rounded-3xl border-2 border-cream bg-cream p-7 text-ink shadow-hard-cream md:p-9">
                <div className="flex items-center gap-3">
                  <Star className="size-5 text-tomato" />
                  <h3 className="font-display text-3xl font-semibold">
                    Hours
                  </h3>
                </div>
                <div className="mt-5">
                  {SITE.hours.map((h) => (
                    <div
                      key={h.days}
                      className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/15 py-4"
                    >
                      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink-2">
                        {h.days}
                      </span>
                      <span className="font-display text-xl md:text-2xl">
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 rounded-2xl border-2 border-ink bg-aperi p-5">
                  <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em]">
                    <Star className="size-3.5" />
                    Aperitivo hour
                  </p>
                  <p className="mt-2 font-display text-2xl leading-tight">
                    {SITE.aperitivo.days} · {SITE.aperitivo.time}
                  </p>
                  <p className="mt-1.5 text-sm font-medium">
                    {SITE.aperitivo.detail}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
