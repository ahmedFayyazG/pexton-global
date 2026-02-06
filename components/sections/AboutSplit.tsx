import Image from "next/image";
import Button from "@/components/ui/Button";

export default function AboutSplit() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[520px]">
          <div className="relative min-h-[420px]">
            <Image
              src="/images/about.jpg"
              alt="About image"
              fill
              className="object-cover"
            />
            <div className="absolute bottom-6 left-6 text-white/90 italic text-sm">
              Commercial HQ Build
            </div>
          </div>

          <div className="bg-mg-deep text-white px-10 py-12">
            <div className="text-[11px] uppercase tracking-[0.18em] text-white/70">
              — NATIONAL COMMERCIAL BUILDER
            </div>
              <h2 className="mt-4 text-4xl font-semibold leading-tight">
              About Watan <br /> Builders
            </h2>

            <div className="mt-5 space-y-4 text-sm text-white/80 leading-6">
              <p>
                Watan Builders is a large-scale commercial construction company
                delivering landmark developments, industrial facilities, and
                infrastructure programs across the UK. With 40+ years of
                delivery experience, our teams manage complex projects with
                disciplined planning and proven site leadership.
              </p>
              <p>
                We partner with developers, public bodies, and enterprise
                clients to execute design-build, construction management, and
                phased delivery programs with transparent reporting and strict
                safety performance.
              </p>
              <p>
                Our in-house capabilities span preconstruction, BIM
                coordination, procurement, and commissioning to bring projects
                online faster and more reliably. With Watan Builders, you're
                investing in scale, quality, and certainty.
              </p>
              <p>
                Talk to our team about your commercial program and we will
                tailor a delivery strategy to your scope and timeline.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button>
                Call Us <span aria-hidden>→</span>
              </Button>
              <Button className="bg-mg-blue-2 hover:brightness-95">
                Request a Free Quote <span aria-hidden>→</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
