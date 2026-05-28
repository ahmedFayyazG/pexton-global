import Image from "next/image";
import Button from "@/components/ui/Button";
import { siteImages } from "@/lib/siteImages";

export default function AboutSplit() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[520px]">
          <div className="relative min-h-[420px]">
            <Image
              src={siteImages.about}
              alt="About image"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              unoptimized
              className="object-cover"
            />
            <div className="absolute bottom-6 left-6 text-white/90 italic text-sm">
              Commercial HQ Build
            </div>
          </div>

          <div className="bg-mg-deep text-white px-10 py-12">
            <div className="text-[11px] uppercase tracking-[0.18em] text-white/70">
              — UK CONSTRUCTION & BUILDING SERVICES
            </div>
            <h2 className="mt-4 text-4xl font-semibold leading-tight">
              About Pexton <br /> Global
            </h2>

            <div className="mt-5 space-y-4 text-sm text-white/80 leading-6">
              <p>
                PEXTON GLOBAL LIMITED is an active private limited company
                incorporated on 22 March 2023. We deliver construction services
                across the UK for commercial and domestic clients, alongside
                building completion and finishing works.
              </p>
              <p>
                From initial planning through to handover, our focus is on
                quality workmanship, clear communication, and safe delivery on
                site.
              </p>
              <p>
                Our registered office is 4 Moorton Park, Manchester, England,
                M19 2NH (Company No. 14748088).
              </p>
              <p>
                Talk to our team about your project and we’ll tailor an
                approach to your scope, timeline, and budget.
              </p>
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
        </div>
      </div>
    </section>
  );
}
