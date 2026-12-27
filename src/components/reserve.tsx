"use client";

import { useRef, useState } from "react";
import { SITE } from "@/lib/site";
import { gsap, useGSAP, prefersReduced } from "@/lib/gsap";
import { SectionLabel, Zig, Star, ArrowRight } from "./ui";

const TIMES = [
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
  "9:30 PM",
];

const OCCASIONS = [
  "Just hungry",
  "Birthday",
  "Anniversary",
  "Date night",
  "Business",
  "Celebration",
];

interface Booking {
  name: string;
  date: string;
  time: string;
  party: string;
}

export default function Reserve() {
  const root = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const burst = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState<Booking | null>(null);

  /* client-only "today" for the date input — set via callback ref so it
     survives form remounts and never runs during SSR (deterministic render) */
  const dateRef = (el: HTMLInputElement | null) => {
    if (el) {
      const today = new Date();
      const localDate = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0"),
      ].join("-");
      el.min = localDate;
    }
  };

  useGSAP(
    () => {
      if (prefersReduced()) return;
      gsap.fromTo(
        "[data-res-head]",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: root.current, start: "top 74%" },
        },
      );
      gsap.fromTo(
        "[data-form-card]",
        { y: 70, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-form-card]", start: "top 84%" },
        },
      );
    },
    { scope: root },
  );

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const date = String(data.get("date") ?? "");
    const time = String(data.get("time") ?? "");
    const party = String(data.get("party") ?? "");

    const invalid: HTMLElement[] = [];
    const check = (n: string, v: string) => {
      const el = form.querySelector<HTMLElement>(`[name="${n}"]`);
      if (!el) return;
      const bad = !v;
      el.classList.toggle("field-error", bad);
      if (bad) invalid.push(el);
    };
    check("name", name);
    check("phone", phone);
    check("date", date);
    check("time", time);
    check("party", party);

    if (invalid.length) {
      if (!prefersReduced())
        gsap.fromTo(invalid, { x: -8 }, { x: 0, duration: 0.5, ease: "elastic.out(1, 0.35)" });
      invalid[0]?.focus();
      return;
    }
    setDone({ name, date, time, party });
  };

  useGSAP(
    () => {
      if (!done || prefersReduced()) return;
      gsap.fromTo(
        "[data-success] > *",
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "expo.out", stagger: 0.08, delay: 0.1 },
      );
      if (burst.current) {
        const stars = Array.from(burst.current.children);
        gsap.fromTo(
          stars,
          { x: 0, y: 0, scale: 0, rotate: 0 },
          {
            x: (i: number) => Math.cos((i / stars.length) * Math.PI * 2) * 150,
            y: (i: number) => Math.sin((i / stars.length) * Math.PI * 2) * 120,
            scale: (i: number) => 0.8 + (i % 3) * 0.45,
            rotate: (i: number) => (i % 2 ? 180 : -120),
            duration: 1,
            ease: "expo.out",
            stagger: 0.03,
          },
        );
        gsap.to(stars, { opacity: 0, delay: 1.3, duration: 0.5 });
      }
    },
    { dependencies: [done] },
  );

  const prettyDate = (d: string) => {
    try {
      return new Date(`${d}T12:00:00`).toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      });
    } catch {
      return d;
    }
  };

  return (
    <>
      <Zig bgClass="bg-butter" fill="#f8f1e3" />
      <section
        ref={root}
        id="reserve"
        className="relative overflow-hidden bg-cream py-24 md:py-32"
      >
        <div className="mx-auto grid max-w-[92rem] gap-14 px-5 md:px-10 lg:grid-cols-2 lg:gap-20">
          <div data-res-head>
            <SectionLabel index="07">Reservations</SectionLabel>
            <h2 className="mt-6 font-display text-[clamp(2.5rem,5.5vw,4.8rem)] font-semibold leading-[1.03] tracking-tight">
              Save your seat at <em className="italic text-tomato">the table.</em>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink-2">
              Dinner nightly from 4 PM (weekdays) and 5 PM (weekends). Bringing
              the whole crew? Family style is recommended for parties of 6 or
              more — and required for 12+.
            </p>
            <ul className="mt-8 flex flex-col gap-3.5">
              {[
                "Aperitivo at the bar — walk-ins welcome",
                "Private events for up to 110 seated · 175 standing",
                `Prefer to talk? ${SITE.phonePretty}`,
              ].map((t) => (
                <li
                  key={t}
                  className="flex items-center gap-3 text-sm font-semibold"
                >
                  <Star className="size-3.5 shrink-0 text-tomato" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div
            data-form-card
            className="relative rounded-3xl border-2 border-ink bg-cream-2 p-6 shadow-hard md:p-9"
          >
            <div
              ref={burst}
              aria-hidden
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              {Array.from({ length: 8 }).map((_, i) => (
                <Star key={i} className="absolute size-6 text-tomato opacity-0" />
              ))}
            </div>

            {done ? (
              <div data-success className="relative flex flex-col items-start gap-4 py-6">
                <span className="flex size-16 items-center justify-center rounded-full border-2 border-ink bg-butter shadow-hard-sm">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#211711" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" className="size-8">
                    <path d="M4.5 12.5l5 5 10-11" />
                  </svg>
                </span>
                <h3 className="font-display text-4xl font-semibold">
                  Grazie{done.name ? `, ${done.name.split(" ")[0]}` : ""}!
                </h3>
                <p className="text-base leading-relaxed text-ink-2">
                  This is a preview of the details entered: <strong>{done.party} guests</strong> on{" "}
                  <strong>{prettyDate(done.date)}</strong> at{" "}
                  <strong>{done.time}</strong>. No reservation request has been
                  sent and no table has been booked.
                </p>
                <p className="rounded-xl border-2 border-dashed border-ink/40 bg-cream px-4 py-3 text-xs leading-relaxed text-ink-2">
                  Demo form for this concept site — to confirm a real table,
                  call{" "}
                  <a href={SITE.phoneHref} className="font-bold underline underline-offset-2">
                    {SITE.phonePretty}
                  </a>{" "}
                  or book on{" "}
                  <a
                    href={SITE.links.reservations}
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold underline underline-offset-2"
                  >
                    granmorsi.com
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setDone(null)}
                  className="mt-2 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] underline decoration-tomato decoration-2 underline-offset-8 hover:text-tomato"
                >
                  Make another request
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={submit} noValidate className="relative flex flex-col gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="flex flex-col gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
                      Name *
                    </span>
                    <input name="name" type="text" autoComplete="name" placeholder="Sofia Bianchi" className="field" />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
                      Phone *
                    </span>
                    <input name="phone" type="tel" autoComplete="tel" placeholder="(212) 555-0134" className="field" />
                  </label>
                </div>
                <div className="grid gap-5 sm:grid-cols-3">
                  <label className="flex flex-col gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
                      Date *
                    </span>
                    <input ref={dateRef} name="date" type="date" className="field" />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
                      Time *
                    </span>
                    <select name="time" className="field" defaultValue="">
                      <option value="" disabled>
                        Pick a time
                      </option>
                      {TIMES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
                      Party *
                    </span>
                    <select name="party" className="field" defaultValue="">
                      <option value="" disabled>
                        Guests
                      </option>
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "guest" : "guests"}
                        </option>
                      ))}
                      <option value="9+">9+ — call us</option>
                    </select>
                  </label>
                </div>
                <label className="flex flex-col gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
                    Occasion
                  </span>
                  <select name="occasion" className="field" defaultValue="Just hungry">
                    {OCCASIONS.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </label>
                <button
                  type="submit"
                  className="group mt-1 inline-flex items-center justify-center gap-3 rounded-full border-2 border-ink bg-tomato px-7 py-4 text-sm font-bold uppercase tracking-[0.16em] text-cream shadow-hard transition-transform hover:-translate-y-1"
                >
                  Request a table
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </button>
                <p className="text-center text-[11px] text-ink-2/70">
                  Front-end demo — nothing is sent or stored.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
