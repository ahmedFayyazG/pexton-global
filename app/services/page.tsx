import Header from "@/components/header/Header";
import Footer from "@/components/sections/Footer";
import SectionTitleCard from "@/components/ui/SectionTitleCard";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { siteImages } from "@/lib/siteImages";

const services = [
  {
    title: "Commercial Buildings",
    description:
      "Construction of commercial buildings with practical planning, safe site execution, and reliable handover.",
  },
  {
    title: "Domestic Buildings",
    description:
      "Construction of domestic buildings with a focus on quality workmanship and tidy, respectful delivery.",
  },
  {
    title: "Completion & Finishing",
    description:
      "Other building completion and finishing, including refurbishments, fit-outs, and final-stage works.",
  },
  {
    title: "Refurbishment",
    description:
      "Upgrades and refurbishments to improve space, performance, and aesthetics with minimal disruption.",
  },
  {
    title: "Fit-Outs",
    description:
      "Interior fit-outs and finishing packages tailored to your specification and programme.",
  },
  {
    title: "Project Delivery",
    description:
      "Coordinated delivery from plan to handover with clear communication and accountable site management.",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Header />

      <section className="pt-[120px] pb-16 bg-white">
        <div className="mx-auto max-w-7xl px-10">
          <div className="relative overflow-hidden rounded-3xl border border-black/10 shadow-[0_18px_50px_rgba(0,0,0,0.25)] bg-black">
            <div className="absolute inset-0">
              <Image
                src={siteImages.services[0]}
                alt="Commercial construction services"
                fill
                className="object-cover"
                priority
                sizes="100vw"
                unoptimized
              />
              <div className="absolute inset-0 bg-black/55" />
            </div>
            <div className="relative z-10 px-10 py-16 text-white">
              <div className="text-[11px] tracking-[0.2em] uppercase text-white/70">
                Commercial Delivery
              </div>
              <h1 className="mt-3 text-4xl md:text-5xl font-semibold">
                Commercial Services
              </h1>
              <p className="mt-4 text-sm md:text-base text-white/80 max-w-2xl">
                Pexton Global Limited delivers construction and finishing
                services with safe practices, clear communication, and
                dependable handover.
              </p>
              <div className="mt-6 flex flex-wrap gap-4 text-xs text-white/80">
                <span className="border border-white/30 px-3 py-1">ISO 45001</span>
                <span className="border border-white/30 px-3 py-1">ISO 9001</span>
                <span className="border border-white/30 px-3 py-1">Design-Build</span>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button>Request Preconstruction</Button>
                <Button className="bg-mg-blue-2 hover:brightness-95">
                  View Case Studies
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-2xl border border-black/10 bg-white/95 shadow-[0_14px_40px_rgba(0,0,0,0.12)] p-6 transition hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.18)]"
            >
              <div className="flex items-center justify-between">
                <div className="text-lg font-semibold text-black">
                  {service.title}
                </div>
                <div className="h-2 w-2 rounded-full bg-mg-blue" />
              </div>
              <p className="mt-3 text-sm text-black/70 leading-6">
                {service.description}
              </p>
              <div className="mt-4 text-xs text-mg-blue font-semibold tracking-[0.18em] uppercase">
                Learn More →
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="text-[11px] tracking-[0.2em] uppercase text-black/50">
              Delivery Model
            </div>
            <h2 className="mt-3 text-3xl md:text-4xl font-semibold">
              Built for Complex Commercial Programs
            </h2>
            <p className="mt-4 text-sm text-black/70 leading-6">
              Our teams operate within structured governance, with clear
              decision paths, risk registers, and weekly reporting to keep
              stakeholders aligned from preconstruction through commissioning.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-black/70">
              <div className="rounded-2xl border border-black/10 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.12)] p-4">
                <div className="text-lg font-semibold text-black">240+</div>
                <div>Commercial Projects</div>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.12)] p-4">
                <div className="text-lg font-semibold text-black">12m+</div>
                <div>Sqm Delivered</div>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.12)] p-4">
                <div className="text-lg font-semibold text-black">0.12</div>
                <div>LTIFR</div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                siteImages.services[1],
                siteImages.services[2],
                siteImages.projects[1],
                siteImages.projects[3],
              ].map((src) => (
                <div key={src} className="relative h-48 rounded-2xl border border-black/10 shadow-[0_12px_30px_rgba(0,0,0,0.14)] overflow-hidden">
                  <Image
                    src={src}
                    alt="Construction work"
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    unoptimized
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <SectionTitleCard
          title="Why Pexton Global"
          subtitle="Practical delivery with clear communication, safe working practices, and quality workmanship."
        />
        <div className="mx-auto max-w-6xl px-10 mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            "Clear quotations and straightforward project planning",
            "Quality completion and finishing to specification",
            "On-site coordination with tidy, safe working practices",
          ].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-black/10 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.12)] p-6 text-sm text-black/70"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center rounded-3xl border border-black/10 shadow-[0_18px_50px_rgba(0,0,0,0.15)] overflow-hidden bg-white">
            <div className="relative min-h-[320px]">
              <Image
                src={siteImages.projects[4]}
                alt="Strategic partnerships"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
                unoptimized
              />
              <div className="absolute inset-0 bg-black/45" />
            </div>
            <div className="p-8">
              <div className="text-[11px] tracking-[0.2em] uppercase text-black/50">
                Partnership
              </div>
              <h3 className="mt-3 text-3xl font-semibold">
                Procurement Strategy and Risk Control
              </h3>
              <p className="mt-4 text-sm text-black/70 leading-6">
                We align procurement routes, delivery sequencing, and risk
                management to achieve cost certainty and resilient schedules.
              </p>
              <div className="mt-6 flex flex-wrap gap-4 text-xs text-black/60">
                <span className="border border-black/20 px-3 py-1">NEC / JCT</span>
                <span className="border border-black/20 px-3 py-1">BIM Level 2</span>
                <span className="border border-black/20 px-3 py-1">Frameworks</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
