import Header from "@/components/header/Header";
import Footer from "@/components/sections/Footer";
import SectionTitleCard from "@/components/ui/SectionTitleCard";
import Image from "next/image";

const projects = [
  {
    title: "Flagship Corporate Headquarters",
    sector: "Commercial Tower",
    scope: "38 floors, 120,000 sqm",
  },
  {
    title: "Regional Logistics Hub",
    sector: "Industrial Facility",
    scope: "85,000 sqm distribution campus",
  },
  {
    title: "City Center Office Campus",
    sector: "Commercial",
    scope: "Corporate offices with hybrid facilities",
  },
  {
    title: "Metropolitan Retail Park",
    sector: "Retail Development",
    scope: "Multi-tenant retail with phased handover",
  },
  {
    title: "Waterfront Mixed-Use District",
    sector: "Mixed-Use",
    scope: "Retail, office, and leisure campus",
  },
  {
    title: "Data & Technology Campus",
    sector: "Infrastructure",
    scope: "Tier IV data facility and utilities",
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Header />

      <section className="pt-[120px] pb-16 bg-white">
        <div className="mx-auto max-w-7xl px-10">
          <div className="relative overflow-hidden border-2 border-black/70 shadow-mg-card bg-black">
            <div className="absolute inset-0">
              <Image
                src="/images/project-1.jpg"
                alt="Commercial projects"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-black/55" />
            </div>
            <div className="relative z-10 px-10 py-16 text-white">
              <div className="text-[11px] tracking-[0.2em] uppercase text-white/70">
                Portfolio Highlights
              </div>
              <h1 className="mt-3 text-4xl md:text-5xl font-semibold">
                Selected Projects
              </h1>
              <p className="mt-4 text-sm md:text-base text-white/80 max-w-2xl">
                A snapshot of commercial and infrastructure programs delivered
                with certainty, compliance, and precise handover milestones.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="border-2 border-black/70 bg-white shadow-mg-card overflow-hidden"
            >
              <div className="h-40 relative">
                <Image
                  src="/images/project-3.jpg"
                  alt={project.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute bottom-3 left-3 text-xs text-white/80 tracking-[0.18em] uppercase">
                  {project.sector}
                </div>
              </div>
              <div className="p-6">
                <div className="text-lg font-semibold text-black">
                  {project.title}
                </div>
                <div className="mt-3 text-sm text-black/70">
                  {project.scope}
                </div>
                <div className="mt-4 text-xs text-mg-blue font-semibold tracking-[0.18em] uppercase">
                  Case Study →
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-20">
        <SectionTitleCard
          title="Program Delivery"
          subtitle="We coordinate complex commercial programs with structured handovers, stakeholder governance, and risk visibility."
        />
        <div className="mx-auto max-w-6xl px-10 mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: "Preconstruction", text: "Feasibility, cost certainty, procurement strategy." },
            { label: "Construction", text: "Phased delivery, safety leadership, QA/QC." },
            { label: "Commissioning", text: "Handover, compliance, operational readiness." },
          ].map((item) => (
            <div
              key={item.label}
              className="border-2 border-black/70 bg-white shadow-mg-card p-6"
            >
              <div className="text-sm text-mg-blue font-semibold uppercase tracking-[0.18em]">
                {item.label}
              </div>
              <div className="mt-3 text-sm text-black/70">{item.text}</div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
