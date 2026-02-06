"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import MobileMenu from "./MobileMenu";

const nav = [
  { label: "HOME", href: "/" },
  { label: "SERVICES", href: "/services" },
  { label: "PROJECTS", href: "/projects" },
  { label: "CONTACT", href: "/contact" },
  { label: "JOIN OUR TEAM", href: "/join-our-team" },
];

function MenuIcon() {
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
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={[
          "fixed top-0 left-0 right-0 z-50",
          "h-[100px]",
          scrolled ? "bg-black/40 backdrop-blur" : "bg-black/25",
        ].join(" ")}
      >
        <div className="h-full px-8 flex items-center justify-between">
          <div className="flex items-center">
            <Image
              src="/images/mainlogo2.png"
              alt="Watan Builders logo"
              width={100}
              height={180}
              className="h-[180px] w-auto"
              priority
            />
          </div>

          <div className="flex items-center gap-6 text-white">
            <nav className="hidden lg:flex items-center gap-5 text-[11px] tracking-widest">
              {nav.map((n, i) => (
                <Link
                  key={n.label}
                  href={n.href}
                  className={[
                    "relative opacity-95 hover:opacity-100 transition",
                    i === 0
                      ? "after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-8 after:bg-mg-blue"
                      : "",
                  ].join(" ")}
                >
                  {n.label}
                </Link>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-3 text-white/90 text-sm">
              <span aria-hidden>f</span>
              <span aria-hidden>◎</span>
              <span aria-hidden>♪</span>
            </div>

            <button
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="inline-flex items-center justify-center w-10 h-10 text-white/90 hover:text-white transition"
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
