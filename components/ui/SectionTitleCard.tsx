import { cn } from "@/lib/cn";

export default function SectionTitleCard({
  title,
  subtitle,
  className,
}: {
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-[680px] max-w-[calc(100%-2rem)] text-center",
        className
      )}
    >
      <div className="px-4">
        <div className="mx-auto mb-4 h-1 w-16 rounded-full bg-[#FFC928]" />
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#0B3D25]">
          {title}
        </h2>
        {subtitle ? (
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#6B7280]">
            {subtitle}
          </p>
        ) : null}
      </div>
    </div>
  );
}
