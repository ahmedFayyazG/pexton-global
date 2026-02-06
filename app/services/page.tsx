import Header from "@/components/header/Header";
import Footer from "@/components/sections/Footer";
import SectionTitleCard from "@/components/ui/SectionTitleCard";
import Image from "next/image";

const services = [
  {
    title: "Commercial Towers",
    description:
      "High-rise office and mixed-use towers with complex logistics, tight schedules, and premium finishes.",
  },
  {
    title: "Industrial Facilities",
    description:
      "Large-scale plants, warehouses, and logistics hubs designed for efficiency, safety, and uptime.",
  },
  {
    title: "Retail Developments",
    description:
      "Multi-tenant retail parks and flagship spaces delivered with phased handovers and minimal disruption.",
  },
  {
    title: "Infrastructure Works",
    description:
      "Civil and infrastructure programs with rigorous compliance, program controls, and stakeholder reporting.",
  },
  {
    title: "Corporate Interiors",
    description:
      "End-to-end fit-outs for corporate campuses, including MEP upgrades and technology integration.",
  },
  {
    title: "Design-Build",
    description:
      "Integrated delivery from concept to commissioning, aligned to budget, scope, and performance targets.",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Header />

      <section className="pt-[120px] pb-16 bg-white">
        <div className="mx-auto max-w-7xl px-10">
          <div className="relative overflow-hidden border-2 border-black/70 shadow-mg-card bg-black">
            <div className="absolute inset-0">
              <Image
                src="/images/service-1.jpg"
                alt="Commercial construction services"
                fill
                className="object-cover"
                priority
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
                Watan Builders delivers large-scale commercial construction with
                disciplined program controls, safety leadership, and dependable
                handover milestones.
              </p>
              <div className="mt-6 flex flex-wrap gap-4 text-xs text-white/80">
                <span className="border border-white/30 px-3 py-1">ISO 45001</span>
                <span className="border border-white/30 px-3 py-1">ISO 9001</span>
                <span className="border border-white/30 px-3 py-1">Design-Build</span>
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
              className="group border-2 border-black/70 bg-white shadow-mg-card p-6 transition hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.15)]"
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
        <SectionTitleCard
          title="Why Watan Builders"
          subtitle="Enterprise-grade delivery with transparent reporting, rigorous HSE, and collaborative project controls."
        />
        <div className="mx-auto max-w-6xl px-10 mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            "Integrated preconstruction and BIM coordination",
            "Dedicated commercial and contracts management",
            "Phase-based delivery with operational continuity",
          ].map((item) => (
            <div
              key={item}
              className="border-2 border-black/70 bg-white shadow-mg-card p-6 text-sm text-black/70"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
