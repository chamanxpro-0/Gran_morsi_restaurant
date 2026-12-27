"use client";

import Lenis from "lenis";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type RefObject,
} from "react";
import { gsap, ScrollTrigger, prefersReduced } from "@/lib/gsap";

const LenisCtx = createContext<RefObject<Lenis | null> | null>(null);
export const useLenis = () => useContext(LenisCtx);

/** Keeps `data-lenis-prevent` on an element only while `query` matches.
 *  Nested native scrollers (mobile carousels) need the attribute so touch
 *  swipes scroll them, but on desktop — where they render overflow-visible —
 *  the attribute makes Lenis ignore the wheel and the browser native-jumps
 *  the page (instant scroll, desynced smooth scrolling). So it is applied
 *  exclusively on the breakpoints where the element really scrolls. */
export function useLenisPrevent(
  ref: RefObject<HTMLElement | null>,
  query = "(max-width: 1023px)",
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia(query);
    const apply = () => {
      if (mq.matches) el.setAttribute("data-lenis-prevent", "");
      else el.removeAttribute("data-lenis-prevent");
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [ref, query]);
}

export function useScrollTo() {
  const lenisRef = useLenis();
  return (href: string) => {
    const el = document.querySelector(href) as HTMLElement | null;
    if (!el) return;
    if (lenisRef?.current) {
      lenisRef.current.scrollTo(el, { offset: -68, duration: 1.5 });
    } else {
      const y = el.getBoundingClientRect().top + window.scrollY - 68;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };
}

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReduced()) return;
    const lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const t = setTimeout(refresh, 900);

    return () => {
      window.removeEventListener("load", refresh);
      clearTimeout(t);
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <LenisCtx.Provider value={lenisRef}>{children}</LenisCtx.Provider>;
}
