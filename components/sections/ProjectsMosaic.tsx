import Image from "next/image";
import SectionTitleCard from "@/components/ui/SectionTitleCard";
import Button from "@/components/ui/Button";

const items = [
  {
    size: "big",
    img: "/images/project-1.jpg",
    tag: "Commercial Tower",
    title: "Exchange District HQ, Manchester",
  },
  {
    size: "small",
    img: "/images/project-2.jpg",
    tag: "Industrial",
    title: "North Logistics Hub, Liverpool",
  },
  {
    size: "small",
    img: "/images/project-3.jpg",
    tag: "Commercial",
    title: "City Gate Offices, Birmingham",
  },
  {
    size: "small",
    img: "/images/project-4.jpg",
    tag: "Retail",
    title: "Harbour Retail Park, Leeds",
  },
  {
    size: "small",
    img: "/images/project-5.jpg",
    tag: "Mixed-Use",
    title: "Riverside Exchange, Sheffield",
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
    <div className="relative h-full w-full overflow-hidden">
      <Image src={img} alt={title} fill className="object-cover" />
      <div className="absolute inset-0 bg-black/25" />
      <div className="absolute inset-0 flex items-center justify-center text-center px-6">
        <div className="text-white">
          <div className="text-xs opacity-90">{tag}</div>
          <div className="mt-1 text-xl font-semibold leading-tight">
            {title}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsMosaic() {
  return (
    <section className="bg-white">
      <div className="py-16">
        <SectionTitleCard
          title="Our Projects"
          subtitle="Take a closer look at our portfolio"
        />
      </div>

      <div className="mx-auto max-w-7xl px-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
          <div className="lg:col-span-2 h-[420px] lg:h-[520px]">
            <Tile
              img={items[0].img}
              tag={items[0].tag}
              title={items[0].title}
            />
          </div>
          <div className="grid grid-cols-2 grid-rows-2 h-[420px] lg:h-[520px]">
            {items.slice(1).map((it) => (
              <div key={it.title} className="h-full">
                <Tile img={it.img} tag={it.tag} title={it.title} />
              </div>
            ))}
          </div>
        </div>

        <div className="py-10 flex justify-center">
          <Button className="px-6">
            All Projects <span aria-hidden>→</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
