import Image from "next/image";
import SectionTitleCard from "@/components/ui/SectionTitleCard";
import { siteImages } from "@/lib/siteImages";

const tiles = [
  {
    title: "Commercial Buildings",
    img: siteImages.services[0],
    text: "Practical planning, safe site execution, and dependable handover.",
  },
  {
    title: "Domestic Buildings",
    img: siteImages.services[1],
    text: "Residential construction delivered with tidy, respectful workmanship.",
  },
  {
    title: "Completion & Finishing",
    img: siteImages.services[2],
    text: "Finishing packages, refurbishments, and final-stage works.",
  },
  {
    title: "Refurbishment & Fit-Out",
    img: siteImages.services[3],
    text: "Interior upgrades shaped around your specification and programme.",
  },
];

export default function ServicesMosaic() {
  return (
    <section className="relative bg-[#F8FAFC] py-[100px]">
      <div>
        <SectionTitleCard
          title="Our Services"
          subtitle="Construction of commercial and domestic buildings, plus completion and finishing works delivered with safe practices and clear communication."
          className="relative z-10"
        />
      </div>

      <div className="mx-auto mt-14 grid max-w-7xl grid-cols-1 gap-6 px-6 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((t) => (
          <div
            key={t.title}
            className="group overflow-hidden rounded-xl border border-[#EAEAEA] bg-white shadow-[0_18px_45px_rgba(15,91,53,0.08)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_24px_55px_rgba(15,91,53,0.14)]"
          >
            <div className="relative h-56 overflow-hidden">
              <Image
                src={t.img}
                alt={t.title}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                unoptimized
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute left-5 top-5 h-11 w-11 rounded-lg bg-[#1E88E5] text-white flex items-center justify-center font-bold">
                +
              </div>
            </div>
            <div className="p-6">
              <div className="mb-4 h-1 w-12 rounded-full bg-[#FFC928]" />
              <h3 className="text-xl font-bold text-[#0B3D25]">{t.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#6B7280]">{t.text}</p>
              <div className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-[#1E88E5]">
                Read More
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
