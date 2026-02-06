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
          open ? "opacity-100 bg-black/15" : "opacity-0",
        ].join(" ")}
        onClick={onClose}
      />
      <aside
        className={[
          "absolute top-0 right-0 h-full w-[420px] max-w-[80vw] bg-white",
          "transition-transform duration-300 ease-out",
          open ? "translate-x-0" : "translate-x-full",
        ].join(" ")}
      >
        <button
          onClick={onClose}
          aria-label="Close menu"
          className="absolute -left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black text-white flex items-center justify-center"
        >
          <CloseIcon />
        </button>

        <div className="p-12">
          <nav className="space-y-3 text-sm">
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
                  "block font-medium",
                  idx === 0
                    ? "text-mg-blue underline underline-offset-4"
                    : "text-black",
                ].join(" ")}
              >
                {t.label}
              </a>
            ))}
          </nav>

          <div className="mt-10 flex items-center gap-4 text-black/80">
            <span aria-hidden>f</span>
            <span aria-hidden>◎</span>
            <span aria-hidden>◌</span>
            <span aria-hidden>♪</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
