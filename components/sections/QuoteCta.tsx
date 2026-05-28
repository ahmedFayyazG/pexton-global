"use client";

import Image from "next/image";
import Button from "@/components/ui/Button";
import { useMemo, useState } from "react";
import { siteImages } from "@/lib/siteImages";

export default function QuoteCta() {
  const [sqm, setSqm] = useState<number>(0);

  const quotedMin = useMemo(() => {
    const v = Number.isFinite(sqm) ? Math.max(0, sqm) : 0;
    return Math.round(v * 1500);
  }, [sqm]);

  return (
    <section className="relative">
      <div className="relative h-[560px]">
        <Image
          src={siteImages.quote}
          alt="Quote background"
          fill
          sizes="100vw"
          unoptimized
          className="object-cover"
        />
        <div className="absolute inset-0 bg-mg-deep/75" />

        <div className="relative z-10 mx-auto max-w-7xl px-10 h-full flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full items-center">
            <div className="text-white max-w-xl">
              <h2 className="text-4xl font-semibold leading-tight">
                Ready To Start Building? - Get Your Commercial Quote Today!
              </h2>
              <p className="mt-3 text-sm text-white/80">
                Submit your project details for a tailored commercial estimate
                aligned to scope, schedule, and compliance requirements.
              </p>
              <p className="mt-4 text-sm text-white/80">
                From headquarters and retail campuses to industrial facilities,
                Pexton Global delivers with precision and care.
              </p>
              <div className="mt-6 text-[11px] tracking-[0.18em] text-white/70 uppercase">
                — LET&apos;S MAKE IT HAPPEN.
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button>
                  Call Us <span aria-hidden>→</span>
                </Button>
                <Button className="bg-mg-blue-2 hover:brightness-95">
                  Request a Free Quote <span aria-hidden>→</span>
                </Button>
              </div>
            </div>

            <div className="bg-white border-2 border-black/70 shadow-mg-card p-8 max-w-[560px]">
              <h3 className="text-3xl font-semibold">Quote Form</h3>

              <div className="mt-4 space-y-3">
                <input className="w-full h-9 bg-gray-100 px-3 text-sm" placeholder="Name" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input className="w-full h-9 bg-gray-100 px-3 text-sm" placeholder="Email Address" />
                  <input className="w-full h-9 bg-gray-100 px-3 text-sm" placeholder="Phone Number" />
                </div>
                <input
                  className="w-full h-9 bg-gray-100 px-3 text-sm"
                  placeholder="Square Metres"
                  value={sqm ? String(sqm) : ""}
                  onChange={(e) => setSqm(Number(e.target.value || 0))}
                  inputMode="numeric"
                />
                <div className="text-[11px] text-black/60">
                  Please enter a number greater than or equal to 0.
                  <br />
                  Please enter the size of the build in square metres.
                </div>

                <div className="pt-2">
                  <div className="text-sm font-semibold">Quoted Minimum Cost (£)</div>
                  <div className="text-sm text-black/70">{quotedMin}</div>
                </div>

                <Button className="h-10 px-6 text-xs">Submit</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
