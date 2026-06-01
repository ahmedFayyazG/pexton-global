import Header from "@/components/header/Header";
import Footer from "@/components/sections/Footer";
import SectionTitleCard from "@/components/ui/SectionTitleCard";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { siteImages } from "@/lib/siteImages";

const jobs = [
  {
    title: "Senior Project Manager",
    location: "Manchester, UK",
    type: "Full Time",
    summary:
      "Lead multi-site commercial builds, oversee program controls, and coordinate stakeholder reporting.",
    requirements:
      "10+ years in commercial construction, strong contract administration, and experience with NEC/JCT forms.",
  },
  {
    title: "MEP Construction Manager",
    location: "Birmingham, UK",
    type: "Full Time",
    summary:
      "Manage MEP delivery on large commercial towers with complex commissioning and handover milestones.",
    requirements:
      "8+ years in MEP delivery, coordination with design teams, and proven QA/QC execution.",
  },
];

const companyDetails = [
  {
    label: "Registered Office",
    detail: "4 Moorton Park, Manchester, England, M19 2NH",
  },
  {
    label: "Company Status",
    detail: "Active private limited company",
  },
  {
    label: "Incorporated",
    detail: "22 March 2023",
  },
  {
    label: "Accounts",
    detail:
      "Last accounts made up to 31 March 2025. Next accounts made up to 31 March 2026, due by 31 December 2026.",
  },
  {
    label: "Confirmation Statement",
    detail:
      "Last statement dated 2 April 2026. Next statement date 2 April 2027, due by 16 April 2027.",
  },
  {
    label: "Nature of Business",
    detail:
      "SIC 41201 commercial buildings, 41202 domestic buildings, and 43390 building completion and finishing.",
  },
];

export default function JoinOurTeamPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Header />

      <section className="pt-[120px] pb-16 bg-white">
        <div className="mx-auto max-w-7xl px-10">
          <div className="relative overflow-hidden rounded-3xl border border-black/10 shadow-[0_18px_50px_rgba(0,0,0,0.25)] bg-black">
            <div className="absolute inset-0">
              <Image
                src={siteImages.projects[4]}
                alt="Join Pexton Global"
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
                Careers
              </div>
              <h1 className="mt-3 text-4xl md:text-5xl font-semibold">
                Join Our Team
              </h1>
              <p className="mt-4 text-sm md:text-base text-white/80 max-w-2xl">
                We hire experienced leaders to deliver large-scale commercial and
                infrastructure projects with disciplined program controls.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button>View Open Roles</Button>
                <Button className="bg-mg-blue-2 hover:brightness-95">
                  Talent Network
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 bg-white">
        <SectionTitleCard
          title="Company Details"
          subtitle="Registered information for PEXTON GLOBAL LIMITED."
        />
        <div className="mx-auto max-w-6xl px-10 mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companyDetails.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-black/10 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.12)] p-6"
            >
              <div className="text-lg font-semibold text-black">
                {item.label}
              </div>
              <div className="mt-2 text-sm text-black/70 leading-6">
                {item.detail}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-6xl px-10 space-y-6">
          {jobs.map((job) => (
            <div
              key={job.title}
              className="rounded-2xl border border-black/10 bg-white shadow-[0_14px_40px_rgba(0,0,0,0.12)] p-6 transition hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.18)]"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div className="text-lg font-semibold text-black">
                  {job.title}
                </div>
                <div className="text-sm text-black/60">
                  {job.location} · {job.type}
                </div>
              </div>
              <p className="mt-3 text-sm text-black/70 leading-6">
                {job.summary}
              </p>
              <div className="mt-3 text-sm text-black/60">
                {job.requirements}
              </div>
              <div className="mt-4 text-xs text-mg-blue font-semibold tracking-[0.18em] uppercase">
                Apply Now →
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                siteImages.services[0],
                siteImages.services[1],
                siteImages.projects[2],
                siteImages.projects[3],
              ].map((src) => (
                <div
                  key={src}
                  className="relative h-48 rounded-2xl border border-black/10 shadow-[0_12px_30px_rgba(0,0,0,0.14)] overflow-hidden"
                >
                  <Image
                    src={src}
                    alt="Team culture"
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    unoptimized
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="text-[11px] tracking-[0.2em] uppercase text-black/50">
              Culture
            </div>
            <h2 className="mt-3 text-3xl md:text-4xl font-semibold">
              High-Performance Delivery Environment
            </h2>
            <p className="mt-4 text-sm text-black/70 leading-6">
              We invest in safety leadership, professional development, and
              modern delivery methods to help our teams perform at the highest
              level across commercial programs.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-black/70">
              <div className="rounded-2xl border border-black/10 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.12)] p-4">
                <div className="text-lg font-semibold text-black">1200+</div>
                <div>Site Staff</div>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.12)] p-4">
                <div className="text-lg font-semibold text-black">85%</div>
                <div>Internal Promotion</div>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.12)] p-4">
                <div className="text-lg font-semibold text-black">40+</div>
                <div>Training Programs</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <SectionTitleCard
          title="Why Work Here"
          subtitle="Join a high-performing team delivering landmark commercial projects."
        />
        <div className="mx-auto max-w-6xl px-10 mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            "Competitive compensation and performance bonuses",
            "Professional development and chartership support",
            "High-impact projects with strong safety culture",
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
            <div className="p-8">
              <div className="text-[11px] tracking-[0.2em] uppercase text-black/50">
                Graduate Pathway
              </div>
              <h3 className="mt-3 text-3xl font-semibold">
                Build Your Career with Structured Mentoring
              </h3>
              <p className="mt-4 text-sm text-black/70 leading-6">
                Our graduate pathway connects engineers and construction
                managers with senior mentors, giving you exposure to complex
                commercial builds and long-term growth.
              </p>
              <div className="mt-6 flex flex-wrap gap-4 text-xs text-black/60">
                <span className="border border-black/20 px-3 py-1">Mentorship</span>
                <span className="border border-black/20 px-3 py-1">Chartership</span>
                <span className="border border-black/20 px-3 py-1">Rotations</span>
              </div>
            </div>
            <div className="relative min-h-[320px]">
              <Image
                src={siteImages.projects[0]}
                alt="Graduate pathway"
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
