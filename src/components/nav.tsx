"use client";

import { useEffect, useRef, useState } from "react";
import { NAV_LINKS, SITE } from "@/lib/site";
import { useLenis, useScrollTo } from "./smooth-scroll";
import { gsap, useGSAP, prefersReduced } from "@/lib/gsap";
import { Star } from "./ui";

export default function Nav({ ready }: { ready: boolean }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const root = useRef<HTMLElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const scrollTo = useScrollTo();
  const lenisRef = useLenis();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      lenisRef?.current?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      lenisRef?.current?.start();
      document.documentElement.style.overflow = "";
    }
  }, [open, lenisRef]);

  useGSAP(
    () => {
      if (!ready) return;
      if (prefersReduced()) {
        gsap.set(root.current, { y: 0, opacity: 1 });
        return;
      }
      gsap.fromTo(
        root.current,
        { y: -90, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "expo.out", delay: 0.1 },
      );
    },
    { scope: root, dependencies: [ready] },
  );

  useGSAP(
    () => {
      if (!open || !overlay.current) return;
      const items = overlay.current.querySelectorAll("[data-menu-item]");
      gsap.fromTo(overlay.current, { opacity: 0 }, { opacity: 1, duration: 0.35 });
      gsap.fromTo(
        items,
        { y: 56, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "expo.out",
          stagger: 0.07,
          delay: 0.08,
        },
      );
    },
    { dependencies: [open] },
  );

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const wasOpen = open;
    setOpen(false);
    window.setTimeout(() => scrollTo(href), wasOpen ? 380 : 0);
  };

  return (
    <>
      <header
        ref={root}
        className={`fixed inset-x-0 top-0 z-[70] border-b-2 transition-colors duration-300 ${
          open
            ? "border-transparent bg-transparent text-cream"
            : solid
              ? "border-ink/85 bg-cream/90 text-ink backdrop-blur-md"
              : "border-transparent bg-transparent text-ink"
        }`}
      >
        <nav className="mx-auto flex h-[68px] max-w-[92rem] items-center justify-between px-5 md:px-10">
          <a
            href="#top"
            onClick={go("#top")}
            aria-label="Gran Morsi — back to top"
            className="flex items-center gap-2"
          >
            <span className="font-display text-xl font-semibold tracking-tight md:text-2xl">
              Gran Morsi
            </span>
            <Star className="size-4 text-tomato" />
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={go(l.href)}
                  className="group relative text-[12px] font-bold uppercase tracking-[0.18em] transition-colors hover:text-tomato"
                >
                  {l.label}
                  <span className="absolute -bottom-1.5 left-0 h-[2px] w-full origin-left scale-x-0 bg-tomato transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={SITE.phoneHref}
              className="hidden text-[13px] font-semibold tracking-wide transition-colors hover:text-tomato xl:block"
            >
              {SITE.phonePretty}
            </a>
            <a
              href="#reserve"
              onClick={go("#reserve")}
              className="hidden rounded-full border-2 border-ink bg-tomato px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.14em] text-cream shadow-hard-sm transition-transform duration-200 hover:-translate-y-0.5 sm:inline-block"
            >
              Reserve
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex h-11 w-11 flex-col items-center justify-center gap-[7px] rounded-full border-2 border-current lg:hidden"
            >
              <span
                className={`h-[2px] w-5 bg-current transition-transform duration-300 ${
                  open ? "translate-y-[4.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-[2px] w-5 bg-current transition-transform duration-300 ${
                  open ? "-translate-y-[4.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      {open && (
        <div
          ref={overlay}
          className="fixed inset-0 z-[65] flex flex-col justify-between bg-basil px-6 pb-10 pt-28 text-cream"
        >
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((l, i) => (
              <li key={l.href} data-menu-item>
                <a
                  href={l.href}
                  onClick={go(l.href)}
                  className="flex items-baseline gap-4 font-display text-5xl font-medium tracking-tight transition-colors hover:text-butter sm:text-6xl"
                >
                  <span className="text-sm font-bold text-butter">
                    0{i + 1}
                  </span>
                  {l.label}
                </a>
              </li>
            ))}
            <li data-menu-item className="mt-6">
              <a
                href="#reserve"
                onClick={go("#reserve")}
                className="inline-block rounded-full border-2 border-cream bg-tomato px-7 py-3.5 text-sm font-bold uppercase tracking-[0.14em] text-cream"
              >
                Reserve a table
              </a>
            </li>
          </ul>
          <div data-menu-item className="flex flex-col gap-2 text-sm text-cream/80">
            <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-butter">
              Aperitivo hour · Mon–Fri · 4–6 PM
            </p>
            <p>
              {SITE.addressShort} ·{" "}
              <a href={SITE.phoneHref} className="underline underline-offset-4">
                {SITE.phonePretty}
              </a>
            </p>
          </div>
        </div>
      )}
    </>
  );
}
