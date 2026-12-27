"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, SplitText, useGSAP, prefersReduced } from "@/lib/gsap";
import { SectionLabel, Star } from "./ui";

const HIGHLIGHT = new Set(["passed,", "poured", "fought"]);

export default function Story() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReduced()) return;

      gsap.fromTo(
        "[data-card]",
        { y: 80, opacity: 0, rotate: (i: number) => (i === 0 ? -5 : 4) },
        {
          y: 0,
          opacity: 1,
          rotate: (i: number) => (i === 0 ? -1.5 : 1.5),
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.12,
          scrollTrigger: { trigger: "[data-cards]", start: "top 80%" },
        },
      );

      const statement = root.current?.querySelector("[data-statement]");
      if (statement) {
        const split = new SplitText(statement, {
          type: "words",
          mask: "words",
        });
        split.words.forEach((w) => {
          if (HIGHLIGHT.has(w.textContent ?? ""))
            w.classList.add("italic", "text-tomato");
        });
        gsap.fromTo(
          split.words,
          { yPercent: 110, rotate: 4 },
          {
            yPercent: 0,
            rotate: 0,
            duration: 0.8,
            ease: "expo.out",
            stagger: 0.02,
            scrollTrigger: { trigger: statement, start: "top 82%" },
          },
        );
      }

      gsap.utils.toArray<HTMLElement>("[data-story-img]").forEach((el, i) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.1,
            ease: "expo.inOut",
            delay: i * 0.07,
            scrollTrigger: { trigger: el, start: "top 86%" },
          },
        );
      });

      gsap.to("[data-parallax]", {
        yPercent: (i: number) => (i % 2 === 0 ? -7 : 7),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="story" className="relative bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-[92rem] px-5 md:px-10">
        <SectionLabel index="01">Our Story</SectionLabel>

        <div data-cards className="mt-12 grid gap-6 md:grid-cols-2 md:gap-10">
          <div
            data-card
            className="rotate-[-1.5deg] rounded-3xl border-2 border-ink bg-butter p-8 shadow-hard md:p-10"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.24em]">
              Italian · adjective
            </p>
            <p className="mt-3 font-display text-[clamp(3.5rem,8vw,6.5rem)] italic leading-none">
              gran
            </p>
            <p className="mt-4 text-base font-medium md:text-lg">
              big · grand · generous
            </p>
          </div>
          <div
            data-card
            className="rotate-[1.5deg] rounded-3xl border-2 border-ink bg-blush p-8 shadow-hard md:translate-y-10 md:p-10"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.24em]">
              Italian · noun
            </p>
            <p className="mt-3 font-display text-[clamp(3.5rem,8vw,6.5rem)] leading-none">
              morsi
            </p>
            <p className="mt-4 text-base font-medium md:text-lg">
              bites · mouthfuls · the good stuff
            </p>
          </div>
        </div>

        <p
          data-statement
          className="mt-16 max-w-4xl font-display text-[clamp(1.65rem,4.2vw,3.3rem)] font-medium leading-[1.2] tracking-tight md:mt-24"
        >
          An airy, two-floor corner of Tribeca where boldly-flavored Italian
          fare gets passed, poured and fought over — one big bite at a time.
        </p>

        <div className="mt-14 grid gap-10 md:mt-24 md:grid-cols-12 md:gap-8">
          <figure data-story-img className="md:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border-2 border-ink">
              <div data-parallax className="absolute inset-x-0 -inset-y-[10%]">
                <Image
                  src="/images/interior.png"
                  alt="The airy two-floor dining room with arched windows"
                  fill
                  sizes="(min-width: 768px) 55vw, 90vw"
                  className="object-cover"
                />
              </div>
            </div>
            <figcaption className="mt-3 inline-block -rotate-1 rounded-lg border-2 border-ink bg-cream px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em]">
              the dining room
            </figcaption>
          </figure>

          <figure data-story-img className="md:col-span-5 md:translate-y-10">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border-2 border-ink shadow-hard">
              <div data-parallax className="absolute inset-x-0 -inset-y-[10%]">
                <Image
                  src="/images/oven.png"
                  alt="The brick oven with flames licking a fresh pizza"
                  fill
                  sizes="(min-width: 768px) 38vw, 90vw"
                  className="object-cover"
                />
              </div>
            </div>
            <figcaption className="mt-3 inline-block rotate-1 rounded-lg border-2 border-ink bg-cream px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em]">
              the brick oven
            </figcaption>
          </figure>

          <figure data-story-img className="md:col-span-4 md:col-start-3 md:-translate-y-4">
            <div className="relative aspect-square overflow-hidden rounded-3xl border-2 border-ink">
              <div data-parallax className="absolute inset-x-0 -inset-y-[10%]">
                <Image
                  src="/images/chef.png"
                  alt="A chef plating fresh handmade pasta"
                  fill
                  sizes="(min-width: 768px) 30vw, 90vw"
                  className="object-cover"
                />
              </div>
            </div>
            <figcaption className="mt-3 inline-block -rotate-1 rounded-lg border-2 border-ink bg-cream px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em]">
              the hands
            </figcaption>
          </figure>
        </div>

        <div className="mt-14 flex flex-wrap gap-3.5">
          {[
            "Two floors of airy dining",
            "Private events up to 175 guests",
            "Polpette that Beat Bobby Flay",
          ].map((t) => (
            <span
              key={t}
              className="flex items-center gap-2.5 rounded-full border-2 border-ink bg-cream px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] md:text-xs"
            >
              <Star className="size-3.5 text-tomato" />
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
