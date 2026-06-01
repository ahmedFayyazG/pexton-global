function StarIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <polygon points="12 2 15 9 22 9 16.5 13.5 18.5 21 12 16.8 5.5 21 7.5 13.5 2 9 9 9" />
    </svg>
  );
}

function BadgeIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="8" r="6" />
      <path d="M8 14l-2 8 6-4 6 4-2-8" />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M8 13h8" />
      <path d="M8 17h5" />
    </svg>
  );
}

const items = [
  { icon: StarIcon, title: "Commercial & Domestic Builds" },
  { icon: BadgeIcon, title: "Safe Site Practice" },
  { icon: FileIcon, title: "Completion & Finishing" },
];

export default function FeatureStrip() {
  return (
    <section className="bg-mg-strip text-white">
      <div className="mx-auto max-w-7xl px-10">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {items.map((it, i) => {
            const Icon = it.icon;
            return (
              <div
                key={it.title}
                className={[
                  "flex items-center gap-4 py-10",
                  i === 1
                    ? "md:border-x md:border-white/10 md:px-10"
                    : "md:px-10",
                ].join(" ")}
              >
                <div className="text-[#FFC928]"><Icon /></div>
                <div className="text-sm font-semibold">{it.title}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
