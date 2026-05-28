import Image from "next/image";
import Button from "@/components/ui/Button";

const heroBg = "/images/hero-unsplash.jpg";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-[760px] pt-[100px]">
      <Image
        src={heroBg}
        alt="Pexton Global hero background"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/35" />

      <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-4">
        {["f", "◎", "♪", "☎"].map((t) => (
          <div
            key={t}
            className="w-10 h-10 rounded-full bg-black/35 border border-white/20 text-white flex items-center justify-center"
          >
            {t}
          </div>
        ))}
      </div>

      <div className="relative z-10 px-10 lg:px-16">
        <div className="max-w-3xl pt-32">
          <div className="text-white/80 text-[11px] tracking-[0.18em] uppercase">
            — COMMERCIAL, DOMESTIC, & FINISHING WORKS
          </div>
          <h1 className="mt-4 text-white text-6xl font-thin leading-[1.05]">
            Pexton Global
          </h1>
          <p className="mt-3 text-white/90 text-sm">
            Construction, completion, and finishing services across the UK
          </p>

          <div className="mt-7 flex flex-wrap gap-4">
            <Button>
              Call Us <span aria-hidden>→</span>
            </Button>
            <Button className="bg-mg-blue-2 hover:brightness-95">
              Request a Free Quote <span aria-hidden>→</span>
            </Button>
          </div>

          <div className="mt-8 text-white/90">
            <div className="text-xs text-white/70 tracking-[0.2em] uppercase">
              Safety & Quality Certified
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
