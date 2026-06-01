"use client";

import Image from "next/image";
import { useState } from "react";
import { siteImages } from "@/lib/siteImages";

const slides = siteImages.videos;

export default function RecentVideos() {
  const [idx, setIdx] = useState(1);

  const prev = () => setIdx((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIdx((i) => (i + 1) % slides.length);

  const left = slides[(idx - 1 + slides.length) % slides.length];
  const center = slides[idx];
  const right = slides[(idx + 1) % slides.length];

  return (
    <section className="bg-white py-[100px]">
      <h2 className="text-center text-4xl font-extrabold text-[#0B3D25]">
        Recent Project Videos
      </h2>

      <div className="mx-auto mt-12 max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          <div className="relative h-[240px] overflow-hidden rounded-xl border border-[#EAEAEA] shadow-[0_18px_45px_rgba(15,91,53,0.08)] lg:h-[280px]">
            <Image
              src={left}
              alt="Video thumbnail left"
              fill
              sizes="100vw"
              unoptimized
              className="object-cover"
            />
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFC928] text-[#0B3D25]"
              aria-label="Previous video"
            >
              ‹
            </button>
          </div>

          <div className="relative h-[260px] overflow-hidden rounded-xl border border-[#EAEAEA] shadow-[0_22px_55px_rgba(15,91,53,0.12)] lg:h-[320px]">
            <Image
              src={center}
              alt="Video thumbnail center"
              fill
              sizes="100vw"
              unoptimized
              className="object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-[#FFC928] text-[#0B3D25] flex items-center justify-center">
                ▶
              </div>
            </div>
          </div>

          <div className="relative h-[240px] overflow-hidden rounded-xl border border-[#EAEAEA] shadow-[0_18px_45px_rgba(15,91,53,0.08)] lg:h-[280px]">
            <Image
              src={right}
              alt="Video thumbnail right"
              fill
              sizes="100vw"
              unoptimized
              className="object-cover"
            />
            <button
              onClick={next}
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFC928] text-[#0B3D25]"
              aria-label="Next video"
            >
              ›
            </button>
          </div>
        </div>

        <div className="mt-10 flex justify-center gap-3">
          {slides.slice(0, 5).map((_, i) => {
            const active = i === idx;
            return (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={[
                  "w-2 h-2 rounded-full border",
                  active
                    ? "bg-[#0F5B35] border-[#0F5B35]"
                    : "bg-transparent border-[#0F5B35]/20",
                ].join(" ")}
                aria-label={`Go to slide ${i + 1}`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
