"use client";

import { useRef, useState } from "react";
import { MENU, type MenuItem } from "@/lib/menu";
import { SITE } from "@/lib/site";
import { gsap, useGSAP, prefersReduced } from "@/lib/gsap";
import { SectionLabel, Star, ArrowRight } from "./ui";

const TAG_STYLE: Record<string, string> = {
  v: "border-[#9bd88f]/60 text-[#9bd88f]",
  gf: "border-butter/60 text-butter",
  pb: "border-blush/60 text-blush",
};

function Item({ item }: { item: MenuItem }) {
  return (
    <li
      data-menu-entry
      data-img={item.img ?? "/images/hero-table.png"}
      className="border-b border-cream/15 py-4"
    >
      <div className="flex items-baseline gap-3">
        <h4 className="font-display text-xl font-medium md:text-[1.3rem]">
          {item.name}
          {item.hot && (
            <span className="ml-2 inline-block -rotate-2 rounded-md bg-butter px-2 py-0.5 align-middle text-[9px] font-bold uppercase tracking-[0.12em] text-ink">
              {item.hot}
            </span>
          )}
        </h4>
        <span className="flex-1 -translate-y-1 border-b-2 border-dotted border-cream/25" />
        <span className="text-lg font-semibold text-butter">{item.price}</span>
      </div>
      {item.desc && (
        <p className="mt-1.5 pr-8 text-sm leading-relaxed text-cream/65">
          {item.desc}
          {item.tags?.map((t) => (
            <span
              key={t}
              className={`ml-1.5 inline-block rounded border px-1.5 py-px align-middle text-[9px] font-bold tracking-[0.14em] ${TAG_STYLE[t]}`}
            >
              {t.toUpperCase()}
            </span>
          ))}
        </p>
      )}
    </li>
  );
}

export default function MenuSection() {
  const root = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const previewImg = useRef<HTMLImageElement>(null);
  const [tab, setTab] = useState(MENU[0].id);
  const active = MENU.find((c) => c.id === tab) ?? MENU[0];

  // floating dish preview that follows the cursor (desktop)
  useGSAP(
    () => {
      if (window.matchMedia("(hover: none)").matches) return;
      const el = preview.current;
      const section = root.current;
      if (!el || !section) return;

      gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0.6, opacity: 0, rotate: 6 });
      const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });

      const onMove = (e: MouseEvent) => {
        xTo(e.clientX);
        yTo(e.clientY);
      };
      const onOver = (e: MouseEvent) => {
        const item = (e.target as HTMLElement).closest<HTMLElement>("[data-img]");
        if (item && previewImg.current) {
          previewImg.current.src = item.dataset.img ?? "";
          gsap.to(el, { scale: 1, opacity: 1, rotate: 3, duration: 0.4, ease: "back.out(1.6)" });
        }
      };
      const onOut = (e: MouseEvent) => {
        const item = (e.target as HTMLElement).closest("[data-img]");
        if (item) gsap.to(el, { scale: 0.6, opacity: 0, rotate: 6, duration: 0.25 });
      };

      section.addEventListener("mousemove", onMove, { passive: true });
      section.addEventListener("mouseover", onOver);
      section.addEventListener("mouseout", onOut);
      return () => {
        section.removeEventListener("mousemove", onMove);
        section.removeEventListener("mouseover", onOver);
        section.removeEventListener("mouseout", onOut);
      };
    },
    { scope: root },
  );

  // stagger items in on tab change
  useGSAP(
    () => {
      if (prefersReduced()) return;
      const items = listRef.current?.querySelectorAll("[data-menu-entry]");
      if (!items?.length) return;
      gsap.fromTo(
        items,
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, ease: "power3.out", stagger: 0.03 },
      );
    },
    { scope: listRef, dependencies: [tab] },
  );

  // header + family card reveals
  useGSAP(
    () => {
      if (prefersReduced()) return;
      gsap.fromTo(
        "[data-menu-head]",
        { y: 56, opacity: 0 },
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
        "[data-family]",
        { y: 70, opacity: 0, rotate: -3 },
        {
          y: 0,
          opacity: 1,
          rotate: 1,
          duration: 0.9,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-family]", start: "top 88%" },
        },
      );
    },
    { scope: root },
  );

  return (
    <>
      <section
        ref={root}
        id="menu"
        className="relative bg-ink pb-24 pt-14 text-cream md:pt-20 md:pb-32"
      >
        <div className="mx-auto max-w-[92rem] px-5 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div data-menu-head className="max-w-2xl">
              <SectionLabel index="03" dark>
                The Menu
              </SectionLabel>
              <h2 className="mt-6 font-display text-[clamp(2.6rem,6vw,5.2rem)] font-semibold leading-[1.02] tracking-tight">
                Made for <em className="italic text-butter">sharing.</em>
              </h2>
            </div>
            <p
              data-menu-head
              className="max-w-xs text-sm leading-relaxed text-cream/70"
            >
              Dinner, served nightly. Sourdough pizza from the brick oven,
              pasta cut by hand, and a bar that takes its spritz seriously.
            </p>
          </div>

          <div data-menu-head className="relative mt-12">
            <div
              role="tablist"
              aria-label="Menu categories"
              className="no-scrollbar flex gap-2.5 overflow-x-auto pb-1 pr-8"
            >
              {MENU.map((c) => (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={tab === c.id}
                  onClick={() => setTab(c.id)}
                  className={`shrink-0 rounded-full border-2 px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.16em] transition-all duration-200 ${
                    tab === c.id
                      ? "border-tomato bg-tomato text-cream shadow-hard-sm"
                      : "border-cream/25 text-cream/70 hover:border-cream/70 hover:text-cream"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-r from-transparent to-ink lg:hidden"
            />
          </div>

          <p
            data-menu-head
            className="mt-4 text-xs uppercase tracking-[0.2em] text-cream/50"
          >
            {active.blurb}
          </p>

          <div ref={listRef} key={tab} className="mt-8 gap-x-16 lg:columns-2">
            {active.groups.map((g) => (
              <div key={g.title} className="break-inside-avoid pb-6">
                <div className="flex flex-wrap items-baseline gap-3 pt-4">
                  <Star className="size-3.5 shrink-0 translate-y-[-2px] text-tomato" />
                  <h3 className="font-display text-2xl font-medium">
                    {g.title}
                  </h3>
                  {g.note && (
                    <span className="text-xs uppercase tracking-[0.18em] text-cream/50">
                      {g.note}
                    </span>
                  )}
                </div>
                <ul className="mt-2">
                  {g.items.map((item) => (
                    <Item key={item.name} item={item} />
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            data-family
            className="relative mt-12 rounded-3xl border-2 border-cream/90 bg-butter p-8 text-ink shadow-hard-cream md:p-12"
          >
            <div className="flex flex-wrap items-center justify-between gap-8">
              <div className="max-w-xl">
                <p className="text-[11px] font-bold uppercase tracking-[0.24em]">
                  Feeding a crowd?
                </p>
                <h3 className="mt-2 font-display text-3xl font-semibold md:text-4xl">
                  Family style, $95 a head.
                </h3>
                <p className="mt-3 text-sm leading-relaxed md:text-base">
                  Pick 3 antipasti, 1 pizza, 3 pastas &amp; mains and 2 sides —
                  plus chef&rsquo;s-choice dolci — served for the whole table.
                  Parties of 6+ recommended, 12+ required.
                </p>
              </div>
              <a
                href={`mailto:${SITE.email}`}
                className="group inline-flex items-center gap-3 rounded-full border-2 border-ink bg-ink px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.14em] text-cream transition-transform hover:-translate-y-0.5"
              >
                Plan with us
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-xs text-cream/55">
            <p className="max-w-xl leading-relaxed">
              Gluten-free pasta +$4 · prices before tax &amp; gratuity · sample
              menu from current public offerings — items &amp; pricing to be
              confirmed with the restaurant. Browse only — ordering happens at
              the table.
            </p>
            <a
              href={SITE.links.menu}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 font-bold uppercase tracking-[0.16em] text-cream transition-colors hover:text-butter"
            >
              Full menu &amp; wine list — granmorsi.com
              <ArrowRight className="size-4 -rotate-45 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        <div
          ref={preview}
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-72 w-56 overflow-hidden rounded-2xl border-2 border-cream opacity-0 shadow-hard-cream lg:block"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img ref={previewImg} alt="" className="size-full object-cover" />
        </div>
      </section>
    </>
  );
}
