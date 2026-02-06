import Header from "@/components/header/Header";
import Footer from "@/components/sections/Footer";
import SectionTitleCard from "@/components/ui/SectionTitleCard";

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
        <SectionTitleCard
          title="Commercial Services"
          subtitle="Watan Builders delivers large-scale commercial construction with robust program controls and safety leadership."
        />
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="border-2 border-black/70 bg-white shadow-mg-card p-6"
            >
              <div className="text-lg font-semibold text-black">
                {service.title}
              </div>
              <p className="mt-3 text-sm text-black/70 leading-6">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
