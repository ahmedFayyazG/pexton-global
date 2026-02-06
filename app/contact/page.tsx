import Header from "@/components/header/Header";
import Footer from "@/components/sections/Footer";
import ContactSplit from "@/components/sections/ContactSplit";
import SectionTitleCard from "@/components/ui/SectionTitleCard";
import Image from "next/image";
import Button from "@/components/ui/Button";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Header />

      <section className="pt-[120px] pb-10 bg-white">
        <div className="mx-auto max-w-7xl px-10">
          <div className="relative overflow-hidden rounded-3xl border border-black/10 shadow-[0_18px_50px_rgba(0,0,0,0.25)] bg-black">
            <div className="absolute inset-0">
              <Image
                src="/images/contact-bg.jpg"
                alt="Contact Watan Builders"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-black/55" />
            </div>
            <div className="relative z-10 px-10 py-16 text-white">
              <div className="text-[11px] tracking-[0.2em] uppercase text-white/70">
                Let’s Build
              </div>
              <h1 className="mt-3 text-4xl md:text-5xl font-semibold">
                Contact Watan Builders
              </h1>
              <p className="mt-4 text-sm md:text-base text-white/80 max-w-2xl">
                Discuss commercial procurement routes, design-build delivery,
                and project timelines with our preconstruction team.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button>Schedule a Call</Button>
                <Button className="bg-mg-blue-2 hover:brightness-95">
                  Request Bid Support
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSplit />

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <div className="text-[11px] tracking-[0.2em] uppercase text-black/50">
              Client Support
            </div>
            <h2 className="mt-3 text-3xl md:text-4xl font-semibold">
              Dedicated Commercial Response Team
            </h2>
            <p className="mt-4 text-sm text-black/70 leading-6">
              Our commercial response team supports procurement, technical
              queries, and program scheduling with rapid turnaround and clear
              documentation.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-black/70">
              <div className="rounded-2xl border border-black/10 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.12)] p-4">
                <div className="text-lg font-semibold text-black">24h</div>
                <div>Initial Response</div>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.12)] p-4">
                <div className="text-lg font-semibold text-black">30+</div>
                <div>Precon Specialists</div>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.12)] p-4">
                <div className="text-lg font-semibold text-black">98%</div>
                <div>Client Retention</div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "/images/contact-bg.jpg",
                "/images/project-2.jpg",
                "/images/project-5.jpg",
                "/images/service-4.jpg",
              ].map((src) => (
                <div
                  key={src}
                  className="relative h-48 rounded-2xl border border-black/10 shadow-[0_12px_30px_rgba(0,0,0,0.14)] overflow-hidden"
                >
                  <Image src={src} alt="Commercial support" fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <SectionTitleCard
          title="Office Locations"
          subtitle="Regional teams support projects across major UK commercial hubs."
        />
        <div className="mx-auto max-w-6xl px-10 mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { city: "Manchester", detail: "HQ · Commercial Delivery" },
            { city: "Birmingham", detail: "Midlands · Infrastructure" },
            { city: "Leeds", detail: "North · Industrial & Logistics" },
          ].map((office) => (
            <div
              key={office.city}
              className="rounded-2xl border border-black/10 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.12)] p-6"
            >
              <div className="text-lg font-semibold text-black">
                {office.city}
              </div>
              <div className="mt-2 text-sm text-black/70">{office.detail}</div>
              <div className="mt-4 text-xs text-mg-blue font-semibold tracking-[0.18em] uppercase">
                Schedule Meeting →
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center rounded-3xl border border-black/10 shadow-[0_18px_50px_rgba(0,0,0,0.15)] overflow-hidden bg-white">
            <div className="relative min-h-[320px]">
              <Image
                src="/images/project-1.jpg"
                alt="Commercial headquarters"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/40" />
            </div>
            <div className="p-8">
              <div className="text-[11px] tracking-[0.2em] uppercase text-black/50">
                Corporate HQ
              </div>
              <h3 className="mt-3 text-3xl font-semibold">
                Procurement and Executive Briefings
              </h3>
              <p className="mt-4 text-sm text-black/70 leading-6">
                Schedule an executive briefing at our headquarters to align on
                procurement strategy, delivery structure, and governance.
              </p>
              <div className="mt-6 flex flex-wrap gap-4 text-xs text-black/60">
                <span className="border border-black/20 px-3 py-1">Boardroom</span>
                <span className="border border-black/20 px-3 py-1">Data Room</span>
                <span className="border border-black/20 px-3 py-1">Precon Labs</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
