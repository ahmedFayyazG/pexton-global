"use client";

import { useMemo, useState } from "react";
import Button from "@/components/ui/Button";

type T = { text: string; stars: number; tag: string };

const data: T[] = [
  {
    text:
      "…delivered a 12-storey commercial HQ on a tight program with zero lost-time incidents… Highly recommend. 10/10",
    stars: 5,
    tag: "Commercial HQ",
  },
  {
    text:
      "Absolutely 5 star service delivering our logistics hub with phased handover and live operations maintained throughout…",
    stars: 5,
    tag: "Industrial Facility",
  },
  {
    text:
      "Pexton Global completed our mixed-use works with strong coordination, tidy site practice, and a great finish…",
    stars: 5,
    tag: "Mixed-Use",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(1);
  const ordered = useMemo(() => {
    return [data[(active + 2) % 3], data[active], data[(active + 1) % 3]];
  }, [active]);

  return (
    <section className="bg-white py-16">
      <div className="text-center text-[11px] tracking-[0.18em] text-black/50">
        CLIENT TESTIMONIALS
      </div>

      <div className="mx-auto max-w-7xl px-10 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {ordered.map((t, idx) => {
            const isActive = idx === 1;
            return (
              <div key={idx} className="text-center">
                <div
                  className={[
                    "relative px-8 py-10",
                    isActive
                      ? "bg-mg-blue text-white"
                      : "bg-zinc-200 text-black/50",
                  ].join(" ")}
                >
                  <div className="text-6xl leading-none opacity-20 absolute left-6 top-4">
                    “
                  </div>
                  <p className="relative text-sm leading-6">{t.text}</p>
                  <div className="mt-6 text-orange-200 tracking-widest">
                    {"★".repeat(t.stars)}
                  </div>

                  {isActive ? (
                    <div className="absolute left-1/2 -translate-x-1/2 -bottom-3 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[12px] border-t-mg-blue" />
                  ) : null}
                </div>

                <div className="mt-6 text-xs text-black/40">{t.tag}</div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center gap-3">
          <button
            className="text-xs text-black/60 hover:text-black transition"
            onClick={() => setActive((a) => (a + 2) % 3)}
            aria-label="Previous testimonial"
          >
            ←
          </button>
          <button
            className="text-xs text-black/60 hover:text-black transition"
            onClick={() => setActive((a) => (a + 1) % 3)}
            aria-label="Next testimonial"
          >
            →
          </button>
        </div>

        <div className="mt-10 flex justify-center">
          <Button variant="dark" className="px-6 bg-black/80">
            View All Reviews <span aria-hidden>→</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
