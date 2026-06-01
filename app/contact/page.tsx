import Header from "@/components/header/Header";
import Footer from "@/components/sections/Footer";
import ContactSplit from "@/components/sections/ContactSplit";
import SectionTitleCard from "@/components/ui/SectionTitleCard";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { siteImages } from "@/lib/siteImages";

const companyDetails = [
  {
    label: "Registered Office",
    detail: "4 Moorton Park, Manchester, England, M19 2NH",
  },
  {
    label: "Company Status",
    detail: "Active private limited company, incorporated on 22 March 2023",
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
    label: "SIC 41201",
    detail: "Construction of commercial buildings",
  },
  {
    label: "SIC 41202 / 43390",
    detail:
      "Construction of domestic buildings; other building completion and finishing",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Header />

      <section className="pt-[120px] pb-10 bg-white">
        <div className="mx-auto max-w-7xl px-10">
          <div className="relative overflow-hidden rounded-3xl border border-black/10 shadow-[0_18px_50px_rgba(0,0,0,0.25)] bg-black">
            <div className="absolute inset-0">
              <Image
                src={siteImages.contact}
                alt="Contact Pexton Global"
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
                Let’s Build
              </div>
              <h1 className="mt-3 text-4xl md:text-5xl font-semibold">
                Contact Pexton Global
              </h1>
              <p className="mt-4 text-sm md:text-base text-white/80 max-w-2xl">
                Discuss your project scope, timelines, and finishing
                requirements with our team.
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
              Responsive Project Support
            </h2>
            <p className="mt-4 text-sm text-black/70 leading-6">
              We support enquiries, site coordination, and delivery planning
              with clear communication from start to finish.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-black/70">
              <div className="rounded-2xl border border-black/10 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.12)] p-4">
                <div className="text-lg font-semibold text-black">Clear</div>
                <div>Quotations</div>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.12)] p-4">
                <div className="text-lg font-semibold text-black">Safe</div>
                <div>Work Practices</div>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.12)] p-4">
                <div className="text-lg font-semibold text-black">On</div>
                <div>Site Delivery</div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                siteImages.contact,
                siteImages.projects[1],
                siteImages.projects[4],
                siteImages.services[3],
              ].map((src) => (
                <div
                  key={src}
                  className="relative h-48 rounded-2xl border border-black/10 shadow-[0_12px_30px_rgba(0,0,0,0.14)] overflow-hidden"
                >
                  <Image
                    src={src}
                    alt="Project support"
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

      <section className="py-16 bg-white">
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
        <div className="mx-auto max-w-7xl px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center rounded-3xl border border-black/10 shadow-[0_18px_50px_rgba(0,0,0,0.15)] overflow-hidden bg-white">
            <div className="relative min-h-[320px]">
              <Image
                src={siteImages.projects[0]}
                alt="Commercial headquarters"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
                unoptimized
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
