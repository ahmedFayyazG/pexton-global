import Image from "next/image";
import SectionTitleCard from "@/components/ui/SectionTitleCard";
import { siteImages } from "@/lib/siteImages";

const tiles = [
  { title: "Commercial Buildings", img: siteImages.services[0] },
  { title: "Domestic Buildings", img: siteImages.services[1] },
  { title: "Completion & Finishing", img: siteImages.services[2] },
  { title: "Refurbishment & Fit-Out", img: siteImages.services[3] },
];

export default function ServicesMosaic() {
  return (
    <section className="relative bg-white">
      <div className="py-16">
        <SectionTitleCard
          title="Our Services"
          subtitle="Construction of commercial and domestic buildings, plus completion and finishing works delivered with safe practices and clear communication."
          className="relative z-10"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0">
        {tiles.map((t) => (
          <div key={t.title} className="relative h-[520px]">
            <Image
              src={t.img}
              alt={t.title}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              unoptimized
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/20" />

            <div className="absolute inset-0 opacity-0 hover:opacity-100 transition duration-300 bg-black/35">
              <div className="absolute bottom-6 left-6 text-white">
                <div className="text-sm font-medium">{t.title}</div>
                <div className="mt-2 text-xs underline underline-offset-4">
                  Read More
                </div>
              </div>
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
