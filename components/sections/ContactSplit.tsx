import Image from "next/image";
import Button from "@/components/ui/Button";
import { siteImages } from "@/lib/siteImages";

export default function ContactSplit() {
  return (
    <section className="relative">
      <div className="relative h-[520px] lg:h-[460px]">
        <Image
          src={siteImages.contact}
          alt="Contact background"
          fill
          sizes="100vw"
          unoptimized
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 mx-auto max-w-7xl px-10 h-full flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full">
            <div className="bg-white border-2 border-black/70 shadow-mg-card p-8 max-w-[520px]">
              <h3 className="text-4xl font-semibold">Contact Us</h3>
              <div className="mt-4 space-y-3">
                <input
                  className="w-full h-9 bg-gray-100 px-3 text-sm"
                  placeholder="Name"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    className="w-full h-9 bg-gray-100 px-3 text-sm"
                    placeholder="Email Address"
                  />
                  <input
                    className="w-full h-9 bg-gray-100 px-3 text-sm"
                    placeholder="Phone Number"
                  />
                </div>
                <textarea
                  className="w-full h-28 bg-gray-100 px-3 py-2 text-sm resize-none"
                  placeholder="Message"
                />
                <Button className="h-10 px-6 text-xs">Submit</Button>
              </div>
            </div>

            <div className="text-white max-w-xl self-center">
              <h3 className="text-4xl font-semibold">Get In Touch With Us</h3>
              <p className="mt-2 text-sm text-white/80">
                Talk to our commercial delivery team about procurement routes,
                preconstruction planning, and build programs tailored to your
                project scope.
              </p>

              <div className="mt-6 space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <span aria-hidden>✉</span>
                  <span>info@pextonglobal.co.uk</span>
                </div>
                <div className="flex items-center gap-3">
                  <span aria-hidden>📍</span>
                  <span>4 Moorton Park, Manchester, England, M19 2NH</span>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-5 text-lg text-white/90">
                <span aria-hidden>f</span>
                <span aria-hidden>◎</span>
                <span aria-hidden>♪</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
