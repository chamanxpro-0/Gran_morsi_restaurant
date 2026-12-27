"use client";

import { NAV_LINKS, SITE } from "@/lib/site";
import { useScrollTo } from "./smooth-scroll";
import { Star } from "./ui";

export default function Footer() {
  const scrollTo = useScrollTo();

  return (
    <footer className="border-t-2 border-cream/15 bg-ink pb-10 pt-14 text-cream">
      <div className="mx-auto max-w-[92rem] px-5 md:px-10">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("#top");
          }}
          aria-label="Gran Morsi — back to top"
          className="group block"
        >
          <span className="block text-center font-display text-[12.5vw] font-semibold uppercase leading-[0.9] tracking-tight text-stroke-cream transition-colors duration-500 group-hover:text-cream lg:text-[11vw]">
            Gran Morsi
          </span>
        </a>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-cream/15 pt-8">
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-[11px] font-bold uppercase tracking-[0.18em]">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(l.href);
                }}
                className="text-cream/70 transition-colors hover:text-butter"
              >
                {l.label}
              </a>
            ))}
          </div>
          <div className="flex gap-6 text-[11px] font-bold uppercase tracking-[0.18em]">
            <a
              href={SITE.links.instagram}
              target="_blank"
              rel="noreferrer"
              className="text-cream/70 transition-colors hover:text-butter"
            >
              Instagram
            </a>
            <a
              href={SITE.links.menu}
              target="_blank"
              rel="noreferrer"
              className="text-cream/70 transition-colors hover:text-butter"
            >
              Menu
            </a>
            <a
              href={SITE.links.directions}
              target="_blank"
              rel="noreferrer"
              className="text-cream/70 transition-colors hover:text-butter"
            >
              Directions
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 text-[11px] text-cream/40">
          <p>
            © 2026 Gran Morsi · 22 Warren Street, New York, NY
          </p>
          <p className="flex items-center gap-2">
            <Star className="size-3" />
            Independent concept site — demo design, not the official
            granmorsi.com
          </p>
        </div>
      </div>
    </footer>
  );
}
