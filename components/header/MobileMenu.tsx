"use client";

function CloseIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export default function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <div
      className={[
        "fixed inset-0 z-[60] transition",
        open ? "pointer-events-auto" : "pointer-events-none",
      ].join(" ")}
      aria-hidden={!open}
    >
      <div
        className={[
          "absolute inset-0 bg-black/0 transition-opacity duration-200",
          open ? "opacity-100 bg-[#0B3D25]/30" : "opacity-0",
        ].join(" ")}
        onClick={onClose}
      />
      <aside
        className={[
          "absolute top-0 right-0 h-full w-[420px] max-w-[86vw] bg-white shadow-[0_30px_80px_rgba(11,61,37,0.28)]",
          "transition-transform duration-300 ease-out",
          open ? "translate-x-0" : "translate-x-full",
        ].join(" ")}
      >
        <button
          onClick={onClose}
          aria-label="Close menu"
          className="absolute -left-6 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#0F5B35] text-white shadow-lg"
        >
          <CloseIcon />
        </button>

        <div className="p-12">
          <div className="mb-8 text-xs font-semibold uppercase tracking-[0.18em] text-[#1E88E5]">
            Pexton Global
          </div>
          <nav className="space-y-4 text-base">
            {[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "Projects", href: "/projects" },
              { label: "Contact", href: "/contact" },
              { label: "Join Our Team", href: "/join-our-team" },
            ].map((t, idx) => (
              <a
                key={t.label}
                href={t.href}
                className={[
                  "block font-semibold transition hover:text-[#0F5B35]",
                  idx === 0
                    ? "text-[#0F5B35] underline decoration-[#FFC928] decoration-2 underline-offset-8"
                    : "text-[#1F2933]",
                ].join(" ")}
              >
                {t.label}
              </a>
            ))}
          </nav>

          <div className="mt-10 rounded-xl border border-[#EAEAEA] bg-[#F8FAFC] p-5 text-sm leading-6 text-[#6B7280]">
            <div>info@pextonglobal.co.uk</div>
            <div>+44 161 515 7207</div>
            <div>4 Moorton Park, Manchester, England, M19 2NH</div>
          </div>
        </div>
      </aside>
    </div>
  );
}
