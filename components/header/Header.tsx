"use client";

import { useState } from "react";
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

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-[0_10px_35px_rgba(15,91,53,0.12)]">
        <div className="hidden md:block border-b border-[#EAEAEA] bg-white">
          <div className="mx-auto flex h-12 max-w-7xl items-center justify-between px-6 text-xs font-medium text-[#6B7280]">
            <div className="flex items-center gap-6">
              <span>+44 161 515 7207</span>
              <span>info@pextonglobal.co.uk</span>
              <span>Monday - Saturday: 8:00am - 6:00pm</span>
            </div>
            <Link
              href="/contact"
              className="rounded-md bg-[#FFC928] px-4 py-2 font-semibold text-[#0B3D25] transition hover:bg-[#F5B820]"
            >
              Contact Us
            </Link>
          </div>
        </div>

        <div className="bg-[#0F5B35]">
          <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
            <Link href="/" className="flex items-center">
            <Image
              src="/images/prexton.png"
              alt="Pexton Global logo"
              width={72}
              height={72}
              className="h-16 w-auto"
              priority
            />
            </Link>

            <div className="flex items-center gap-5 text-white">
            <nav className="hidden lg:flex items-center gap-7 text-[12px] font-semibold tracking-[0.08em]">
              {nav.map((n, i) => (
                <Link
                  key={n.label}
                  href={n.href}
                  className={[
                    "relative text-white/90 transition hover:text-[#FFC928]",
                    i === 0
                      ? "after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-8 after:bg-[#FFC928]"
                      : "",
                  ].join(" ")}
                >
                  {n.label}
                </Link>
              ))}
            </nav>

            <button
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 text-white transition hover:border-[#FFC928] hover:text-[#FFC928]"
            >
              <MenuIcon />
            </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
