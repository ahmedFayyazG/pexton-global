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
        "mx-auto w-[520px] max-w-[calc(100%-2rem)] border-2 border-black/70 bg-white shadow-mg-card",
        className
      )}
    >
      <div className="px-10 py-7 text-center">
        <h2 className="text-3xl font-semibold tracking-tight">{title}</h2>
        {subtitle ? (
          <p className="mt-2 text-sm text-black/70">{subtitle}</p>
        ) : null}
      </div>
    </div>
  );
}
