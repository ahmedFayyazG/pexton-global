import Header from "@/components/header/Header";
import Footer from "@/components/sections/Footer";
import SectionTitleCard from "@/components/ui/SectionTitleCard";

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

export default function JoinOurTeamPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Header />

      <section className="pt-[120px] pb-16 bg-white">
        <SectionTitleCard
          title="Join Our Team"
          subtitle="Watan Builders hires experienced professionals to deliver large-scale commercial and infrastructure projects."
        />
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-6xl px-10 space-y-6">
          {jobs.map((job) => (
            <div
              key={job.title}
              className="border-2 border-black/70 bg-white shadow-mg-card p-6"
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
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
