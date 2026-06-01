import Image from "next/image";
import Button from "@/components/ui/Button";
import { siteImages } from "@/lib/siteImages";

export default function AboutSplit() {
  return (
    <section className="bg-[#F8FAFC] py-[100px]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-[#EAEAEA] bg-white shadow-[0_24px_70px_rgba(15,91,53,0.12)] lg:grid-cols-2">
          <div className="relative min-h-[460px] overflow-hidden">
            <Image
              src={siteImages.about}
              alt="About image"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              unoptimized
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[#0B3D25]/20" />
            <div className="absolute bottom-6 left-6 rounded-lg bg-white/95 px-4 py-3 text-sm font-semibold text-[#0B3D25] shadow-lg">
              Commercial HQ Build
            </div>
          </div>

          <div className="bg-[#0B3D25] px-8 py-12 text-white md:px-12">
            <div className="text-sm font-bold uppercase tracking-[0.2em] text-[#FFC928]">
              UK Construction & Building Services
            </div>
            <h2 className="mt-5 text-4xl font-extrabold leading-tight md:text-5xl">
              About Pexton <br /> Global
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-7 text-white/80">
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
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-[#0B3D25]">
                Request a Free Quote <span aria-hidden>→</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
