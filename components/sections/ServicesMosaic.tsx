import Image from "next/image";
import SectionTitleCard from "@/components/ui/SectionTitleCard";

const tiles = [
  { title: "Commercial Towers", img: "/images/service-1.jpg" },
  { title: "Corporate Interiors", img: "/images/service-2.jpg" },
  { title: "Industrial Facilities", img: "/images/service-3.jpg" },
  { title: "Infrastructure Works", img: "/images/service-4.jpg" },
];

export default function ServicesMosaic() {
  return (
    <section className="relative bg-white">
      <div className="py-16">
        <SectionTitleCard
          title="Our Services"
          subtitle="We deliver end-to-end commercial construction for complex, high-value projects with disciplined planning, safety leadership, and on-time execution."
          className="relative z-10"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0">
        {tiles.map((t) => (
          <div key={t.title} className="relative h-[520px]">
            <Image src={t.img} alt={t.title} fill className="object-cover" />
            <div className="absolute inset-0 bg-black/20" />

            <div className="absolute inset-0 opacity-0 hover:opacity-100 transition duration-300 bg-black/35">
              {t.title === "Industrial Facilities" ? (
                <div className="absolute bottom-0 left-0 right-0 p-7 bg-red-900/40 text-white">
                  <div className="text-sm font-semibold">{t.title}</div>
                  <p className="mt-2 text-xs leading-5 text-white/90 max-w-[34ch]">
                    We design and build large-scale plants and distribution
                    centers with rigorous compliance, engineering precision,
                    and operational uptime in mind…{" "}
                    <span className="underline underline-offset-4">
                      Read More
                    </span>
                  </p>
                </div>
              ) : (
                <div className="absolute bottom-6 left-6 text-white">
                  <div className="text-sm font-medium">{t.title}</div>
                  <div className="mt-2 text-xs underline underline-offset-4">
                    Read More
                  </div>
                </div>
              )}
            </div>

            <div className="absolute bottom-5 left-5 text-white text-sm font-medium">
              {t.title}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
