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
    <section className="relative bg-[#FFC928] py-[100px]">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-xl">
        <Image
          src={siteImages.quote}
          alt="Quote background"
          fill
          sizes="100vw"
          unoptimized
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#0B3D25]/78" />

        <div className="relative z-10 px-6 py-12 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full items-center">
            <div className="text-white max-w-xl">
              <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">
                Get In Touch: +44 161 515 7207
              </h2>
              <p className="mt-5 text-base leading-7 text-white/80">
                Submit your project details for a tailored commercial estimate
                aligned to scope, schedule, and compliance requirements.
              </p>
              <p className="mt-4 text-base leading-7 text-white/80">
                From headquarters and retail campuses to industrial facilities,
                Pexton Global delivers with precision and care.
              </p>
              <div className="mt-6 text-sm font-bold tracking-[0.2em] text-[#FFC928] uppercase">
                Let&apos;s Make It Happen.
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button>
                  Call Us <span aria-hidden>→</span>
                </Button>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-[#0B3D25]">
                  Request a Free Quote <span aria-hidden>→</span>
                </Button>
              </div>
            </div>

            <div className="max-w-[560px] rounded-xl border border-[#EAEAEA] bg-white p-8 shadow-mg-card">
              <h3 className="text-3xl font-extrabold text-[#0B3D25]">Quote Form</h3>

              <div className="mt-6 space-y-4">
                <input className="h-14 w-full rounded-lg border border-[#EAEAEA] bg-[#F8FAFC] px-4 text-sm outline-none transition focus:border-[#1E88E5] focus:ring-2 focus:ring-[#1E88E5]/20" placeholder="Name" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input className="h-14 w-full rounded-lg border border-[#EAEAEA] bg-[#F8FAFC] px-4 text-sm outline-none transition focus:border-[#1E88E5] focus:ring-2 focus:ring-[#1E88E5]/20" placeholder="Email Address" />
                  <input className="h-14 w-full rounded-lg border border-[#EAEAEA] bg-[#F8FAFC] px-4 text-sm outline-none transition focus:border-[#1E88E5] focus:ring-2 focus:ring-[#1E88E5]/20" placeholder="Phone Number" />
                </div>
                <input
                  className="h-14 w-full rounded-lg border border-[#EAEAEA] bg-[#F8FAFC] px-4 text-sm outline-none transition focus:border-[#1E88E5] focus:ring-2 focus:ring-[#1E88E5]/20"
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
                  <div className="text-sm font-semibold text-[#0B3D25]">Quoted Minimum Cost (£)</div>
                  <div className="text-lg font-bold text-[#1E88E5]">{quotedMin}</div>
                </div>

                <Button>Submit</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
