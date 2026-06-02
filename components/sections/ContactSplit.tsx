import Image from "next/image";
import Button from "@/components/ui/Button";
import { siteImages } from "@/lib/siteImages";

export default function ContactSplit() {
  return (
    <section className="relative bg-[#F3F7F4] py-[100px]">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-xl px-0 shadow-[0_24px_70px_rgba(15,91,53,0.14)] lg:min-h-[520px]">
        <Image
          src={siteImages.contact}
          alt="Contact background"
          fill
          sizes="100vw"
          unoptimized
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#0B3D25]/70" />

        <div className="relative z-10 px-6 py-12 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div className="max-w-[560px] rounded-xl border border-[#EAEAEA] bg-white p-8 shadow-mg-card">
              <h3 className="text-4xl font-extrabold text-[#0B3D25]">Contact Us</h3>
              <div className="mt-6 space-y-4">
                <input
                  className="h-14 w-full rounded-lg border border-[#EAEAEA] bg-[#F8FAFC] px-4 text-sm outline-none transition focus:border-[#1E88E5] focus:ring-2 focus:ring-[#1E88E5]/20"
                  placeholder="Name"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    className="h-14 w-full rounded-lg border border-[#EAEAEA] bg-[#F8FAFC] px-4 text-sm outline-none transition focus:border-[#1E88E5] focus:ring-2 focus:ring-[#1E88E5]/20"
                    placeholder="Email Address"
                  />
                  <input
                    className="h-14 w-full rounded-lg border border-[#EAEAEA] bg-[#F8FAFC] px-4 text-sm outline-none transition focus:border-[#1E88E5] focus:ring-2 focus:ring-[#1E88E5]/20"
                    placeholder="Phone Number"
                  />
                </div>
                <textarea
                  className="h-32 w-full resize-none rounded-lg border border-[#EAEAEA] bg-[#F8FAFC] px-4 py-3 text-sm outline-none transition focus:border-[#1E88E5] focus:ring-2 focus:ring-[#1E88E5]/20"
                  placeholder="Message"
                />
                <Button>Submit</Button>
              </div>
            </div>

            <div className="max-w-xl self-center text-white">
              <div className="text-sm font-bold uppercase tracking-[0.2em] text-[#FFC928]">
                Get In Touch
              </div>
              <h3 className="mt-4 text-4xl font-extrabold">Get In Touch With Us</h3>
              <p className="mt-4 text-base leading-7 text-white/80">
                Talk to our commercial delivery team about procurement routes,
                preconstruction planning, and build programs tailored to your
                project scope.
              </p>

              <div className="mt-8 space-y-4 text-sm">
                <div className="flex items-center gap-3">
                  <span className="text-[#FFC928]" aria-hidden>✉</span>
                  <span>info@pextonglobal.co.uk</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[#FFC928]" aria-hidden>📍</span>
                  <span>4 Moorton Park, Manchester, England, M19 2NH</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[#FFC928]" aria-hidden>☎</span>
                  <span>+44 161 515 7207</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
