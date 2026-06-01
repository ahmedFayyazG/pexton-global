import Image from "next/image";
import Button from "@/components/ui/Button";
import { siteImages } from "@/lib/siteImages";

const heroBg = siteImages.hero;

export default function Hero() {
  return (
    <section id="top" className="relative min-h-[75vh] pt-[128px]">
      <Image
        src={heroBg}
        alt="Pexton Global hero background"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[rgba(5,20,15,0.65)]" />

      <div className="relative z-10 mx-auto flex min-h-[calc(75vh-128px)] max-w-7xl items-center px-6 py-20">
        <div className="max-w-3xl">
          <div className="text-sm font-semibold tracking-[0.22em] text-[#FFC928] uppercase">
            Commercial, Domestic, & Finishing Works
          </div>
          <h1 className="mt-5 text-[38px] font-extrabold leading-[1.04] text-white md:text-[56px] lg:text-[72px]">
            Where Vision <br />
            <span className="text-[#FFC928]">Meets Precision</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
            Pexton Global Limited provides construction, completion, and
            finishing services across the UK with reliable planning, skilled
            workmanship, and clear delivery from start to handover.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Button>
              Contact Us <span aria-hidden>→</span>
            </Button>
            <Button
              variant="outline"
              className="border-white text-white hover:border-white hover:bg-white hover:text-[#0B3D25]"
            >
              Our Work <span aria-hidden>→</span>
            </Button>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-4 text-white">
            {["Active Company", "UK Projects", "Safe Delivery"].map((item) => (
              <div key={item} className="border-l-2 border-[#FFC928] pl-4 text-sm font-semibold">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
