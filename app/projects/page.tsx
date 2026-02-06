import Header from "@/components/header/Header";
import Footer from "@/components/sections/Footer";
import SectionTitleCard from "@/components/ui/SectionTitleCard";

const projects = [
  {
    title: "Exchange District HQ, Manchester",
    sector: "Commercial Tower",
    scope: "38 floors, 120,000 sqm",
  },
  {
    title: "North Logistics Hub, Liverpool",
    sector: "Industrial Facility",
    scope: "85,000 sqm distribution campus",
  },
  {
    title: "City Gate Offices, Birmingham",
    sector: "Commercial",
    scope: "Corporate offices with hybrid facilities",
  },
  {
    title: "Harbour Retail Park, Leeds",
    sector: "Retail Development",
    scope: "Multi-tenant retail with phased handover",
  },
  {
    title: "Riverside Exchange, Sheffield",
    sector: "Mixed-Use",
    scope: "Retail, office, and leisure campus",
  },
  {
    title: "Eastlink Data Campus, Newcastle",
    sector: "Infrastructure",
    scope: "Tier IV data facility and utilities",
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Header />

      <section className="pt-[120px] pb-16 bg-white">
        <SectionTitleCard
          title="Selected Projects"
          subtitle="A snapshot of commercial and infrastructure programs delivered across the UK."
        />
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="border-2 border-black/70 bg-white shadow-mg-card p-6"
            >
              <div className="text-sm text-black/50 tracking-[0.18em] uppercase">
                {project.sector}
              </div>
              <div className="mt-2 text-lg font-semibold text-black">
                {project.title}
              </div>
              <div className="mt-3 text-sm text-black/70">
                {project.scope}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
