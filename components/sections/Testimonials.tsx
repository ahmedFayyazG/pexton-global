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
    <section className="bg-[#F3F7F4] py-[100px]">
      <div className="text-center text-sm font-bold tracking-[0.2em] text-[#1E88E5]">
        CLIENT TESTIMONIALS
      </div>

      <div className="mx-auto mt-12 max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {ordered.map((t, idx) => {
            const isActive = idx === 1;
            return (
              <div key={idx} className="text-center">
                <div
                  className={[
                    "relative rounded-xl border border-[#EAEAEA] px-8 py-10 shadow-[0_18px_45px_rgba(15,91,53,0.08)]",
                    isActive
                      ? "bg-white text-[#1F2933]"
                      : "bg-white/70 text-[#6B7280]",
                  ].join(" ")}
                >
                  <div className="text-6xl leading-none text-[#1E88E5]/20 absolute left-6 top-4">
                    “
                  </div>
                  <p className="relative text-sm leading-6">{t.text}</p>
                  <div className="mt-6 text-[#FFC928] tracking-widest">
                    {"★".repeat(t.stars)}
                  </div>

                  {isActive ? (
                    <div className="absolute left-1/2 -translate-x-1/2 -bottom-3 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[12px] border-t-white" />
                  ) : null}
                </div>

                <div className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#0F5B35]">{t.tag}</div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center gap-3">
          <button
            className="h-10 w-10 rounded-full border border-[#0F5B35]/20 text-[#0F5B35] transition hover:bg-[#0F5B35] hover:text-white"
            onClick={() => setActive((a) => (a + 2) % 3)}
            aria-label="Previous testimonial"
          >
            ←
          </button>
          <button
            className="h-10 w-10 rounded-full border border-[#0F5B35]/20 text-[#0F5B35] transition hover:bg-[#0F5B35] hover:text-white"
            onClick={() => setActive((a) => (a + 1) % 3)}
            aria-label="Next testimonial"
          >
            →
          </button>
        </div>

        <div className="mt-10 flex justify-center">
          <Button variant="secondary" className="px-6">
            View All Reviews <span aria-hidden>→</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
