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
    <section className="bg-white py-16">
      <h2 className="text-center text-3xl font-semibold">
        Recent Project Videos
      </h2>

      <div className="mx-auto max-w-7xl px-10 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          <div className="relative h-[240px] lg:h-[280px]">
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
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-mg-blue text-white flex items-center justify-center"
              aria-label="Previous video"
            >
              ‹
            </button>
          </div>

          <div className="relative h-[260px] lg:h-[320px]">
            <Image
              src={center}
              alt="Video thumbnail center"
              fill
              sizes="100vw"
              unoptimized
              className="object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-mg-blue text-white flex items-center justify-center">
                ▶
              </div>
            </div>
          </div>

          <div className="relative h-[240px] lg:h-[280px]">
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
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-mg-blue text-white flex items-center justify-center"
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
                    ? "bg-mg-blue border-mg-blue"
                    : "bg-transparent border-black/20",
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
