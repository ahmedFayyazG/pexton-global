import Header from "@/components/header/Header";
import Footer from "@/components/sections/Footer";
import SectionTitleCard from "@/components/ui/SectionTitleCard";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { siteImages } from "@/lib/siteImages";

const projects = [
  {
    title: "Flagship Corporate Headquarters",
    sector: "Commercial Tower",
    scope: "38 floors, 120,000 sqm",
    image: siteImages.projects[0],
  },
  {
    title: "Regional Logistics Hub",
    sector: "Industrial Facility",
    scope: "85,000 sqm distribution campus",
    image: siteImages.projects[4],
  },
  {
    title: "City Center Office Campus",
    sector: "Commercial",
    scope: "Corporate offices with hybrid facilities",
    image: siteImages.projects[3],
  },
  {
    title: "Metropolitan Retail Park",
    sector: "Retail Development",
    scope: "Multi-tenant retail with phased handover",
    image: siteImages.services[3],
  },
  {
    title: "Waterfront Mixed-Use District",
    sector: "Mixed-Use",
    scope: "Retail, office, and leisure campus",
    image: siteImages.projects[1],
  },
  {
    title: "Data & Technology Campus",
    sector: "Infrastructure",
    scope: "Tier IV data facility and utilities",
    image: siteImages.projects[5],
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Header />

      <section className="pt-[120px] pb-16 bg-white">
        <div className="mx-auto max-w-7xl px-10">
          <div className="relative overflow-hidden rounded-3xl border border-black/10 shadow-[0_18px_50px_rgba(0,0,0,0.25)] bg-black">
            <div className="absolute inset-0">
              <Image
                src={siteImages.projects[0]}
                alt="Commercial projects"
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
                Portfolio Highlights
              </div>
              <h1 className="mt-3 text-4xl md:text-5xl font-semibold">
                Selected Projects
              </h1>
              <p className="mt-4 text-sm md:text-base text-white/80 max-w-2xl">
                A snapshot of commercial and infrastructure programs delivered
                with certainty, compliance, and precise handover milestones.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button>Download Portfolio</Button>
                <Button className="bg-mg-blue-2 hover:brightness-95">
                  Request Site Tour
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="rounded-2xl border border-black/10 bg-white shadow-[0_14px_40px_rgba(0,0,0,0.12)] overflow-hidden"
            >
              <div className="h-40 relative">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  unoptimized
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
        <div className="mx-auto max-w-7xl px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                siteImages.projects[1],
                siteImages.projects[3],
                siteImages.projects[4],
                siteImages.projects[0],
              ].map((src) => (
                <div key={src} className="relative h-48 rounded-2xl border border-black/10 shadow-[0_12px_30px_rgba(0,0,0,0.14)] overflow-hidden">
                  <Image
                    src={src}
                    alt="Project detail"
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    unoptimized
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="text-[11px] tracking-[0.2em] uppercase text-black/50">
              Program Controls
            </div>
            <h2 className="mt-3 text-3xl md:text-4xl font-semibold">
              Structured Delivery Across All Sites
            </h2>
            <p className="mt-4 text-sm text-black/70 leading-6">
              We coordinate multi-site programs using standardized governance,
              live dashboards, and risk-based sequencing to protect schedule and
              budget certainty.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-black/70">
              <div className="rounded-2xl border border-black/10 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.12)] p-4">
                <div className="text-lg font-semibold text-black">98%</div>
                <div>On-Time Milestones</div>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.12)] p-4">
                <div className="text-lg font-semibold text-black">£4.8B</div>
                <div>Program Value</div>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.12)] p-4">
                <div className="text-lg font-semibold text-black">300+</div>
                <div>Trade Partners</div>
              </div>
            </div>
          </div>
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
              className="rounded-2xl border border-black/10 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.12)] p-6"
            >
              <div className="text-sm text-mg-blue font-semibold uppercase tracking-[0.18em]">
                {item.label}
              </div>
              <div className="mt-3 text-sm text-black/70">{item.text}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center rounded-3xl border border-black/10 shadow-[0_18px_50px_rgba(0,0,0,0.15)] overflow-hidden bg-white">
            <div className="p-8">
              <div className="text-[11px] tracking-[0.2em] uppercase text-black/50">
                Client Partnerships
              </div>
              <h3 className="mt-3 text-3xl font-semibold">
                Repeat Clients Across Sectors
              </h3>
              <p className="mt-4 text-sm text-black/70 leading-6">
                Our commercial clients return for repeat programs because we
                manage complexity with clarity, transparency, and dependable
                outcomes.
              </p>
              <div className="mt-6 flex flex-wrap gap-4 text-xs text-black/60">
                <span className="border border-black/20 px-3 py-1">Commercial</span>
                <span className="border border-black/20 px-3 py-1">Industrial</span>
                <span className="border border-black/20 px-3 py-1">Infrastructure</span>
              </div>
            </div>
            <div className="relative min-h-[320px]">
              <Image
                src={siteImages.projects[1]}
                alt="Commercial partnership"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
                unoptimized
              />
              <div className="absolute inset-0 bg-black/35" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
