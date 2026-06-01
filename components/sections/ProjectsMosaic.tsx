import Image from "next/image";
import SectionTitleCard from "@/components/ui/SectionTitleCard";
import Button from "@/components/ui/Button";
import { siteImages } from "@/lib/siteImages";

const items = [
  {
    size: "big",
    img: siteImages.projects[0],
    tag: "Commercial Tower",
    title: "Flagship Corporate Headquarters",
  },
  {
    size: "small",
    img: siteImages.projects[1],
    tag: "Industrial",
    title: "Regional Logistics Hub",
  },
  {
    size: "small",
    img: siteImages.projects[2],
    tag: "Commercial",
    title: "City Center Office Campus",
  },
  {
    size: "small",
    img: siteImages.projects[3],
    tag: "Retail",
    title: "Metropolitan Retail Park",
  },
  {
    size: "small",
    img: siteImages.projects[4],
    tag: "Mixed-Use",
    title: "Waterfront Mixed-Use District",
  },
];

function Tile({
  img,
  tag,
  title,
}: {
  img: string;
  tag: string;
  title: string;
}) {
  return (
    <div className="group relative h-full w-full overflow-hidden rounded-xl border border-white/10">
      <Image
        src={img}
        alt={title}
        fill
        sizes="100vw"
        unoptimized
        className="object-cover transition duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-[#0B3D25]/45 transition group-hover:bg-[#0B3D25]/65" />
      <div className="absolute inset-0 flex items-end px-6 py-7">
        <div className="text-white">
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#FFC928]">{tag}</div>
          <div className="mt-2 text-2xl font-extrabold leading-tight">
            {title}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsMosaic() {
  return (
    <section className="bg-white py-[100px]">
      <div>
        <SectionTitleCard
          title="Our Projects"
          subtitle="Take a closer look at our portfolio"
        />
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="lg:col-span-2 h-[420px] lg:h-[520px]">
            <Tile
              img={items[0].img}
              tag={items[0].tag}
              title={items[0].title}
            />
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-rows-2 h-auto lg:h-[520px]">
            {items.slice(1).map((it) => (
              <div key={it.title} className="h-full">
                <Tile img={it.img} tag={it.tag} title={it.title} />
              </div>
            ))}
          </div>
        </div>

        <div className="pt-10 flex justify-center">
          <Button className="px-6">
            All Projects <span aria-hidden>→</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
