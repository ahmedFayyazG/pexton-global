import Header from "@/components/header/Header";
import Footer from "@/components/sections/Footer";
import ContactSplit from "@/components/sections/ContactSplit";
import SectionTitleCard from "@/components/ui/SectionTitleCard";
import Image from "next/image";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Header />

      <section className="pt-[120px] pb-10 bg-white">
        <div className="mx-auto max-w-7xl px-10">
          <div className="relative overflow-hidden border-2 border-black/70 shadow-mg-card bg-black">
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
            </div>
          </div>
        </div>
      </section>

      <ContactSplit />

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
              className="border-2 border-black/70 bg-white shadow-mg-card p-6"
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

      <Footer />
    </main>
  );
}
