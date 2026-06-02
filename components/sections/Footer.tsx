import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-mg-footer text-white/85">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image
              src="/images/prexton.png"
              alt="Pexton Global logo"
              width={96}
              height={96}
              className="h-24 w-auto"
            />
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/65">
              Pexton Global Limited provides reliable construction, renovation,
              and building completion services across the UK.
            </p>
          </div>

          <div>
            <div className="text-sm font-semibold mb-3">Services</div>
            <ul className="space-y-2 text-sm text-white/70">
              <li>• Commercial Building Construction</li>
              <li>• Domestic Building Construction</li>
              <li>• Building Completion &amp; Finishing</li>
              <li>• Refurbishment &amp; Fit-Out</li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-semibold mb-3">Quick Links</div>
            <ul className="space-y-2 text-sm text-white/70">
              <li>Home</li>
              <li>Services</li>
              <li>Projects</li>
              <li>Join Our Team</li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-semibold mb-3 text-[#FFC928]">Contact</div>
            <div className="space-y-2 text-sm text-white/70 leading-6">
              <div>PEXTON GLOBAL LIMITED</div>
              <div>Company No. 14748088 · Private limited company</div>
              <div>Status: Active · Incorporated 22 March 2023</div>
              <div>Registered office: 4 Moorton Park, Manchester, England, M19 2NH</div>
              <div>Phone: +44 161 515 7207</div>
              <div>SIC: 41201, 41202, 43390</div>
              <div>✉ info@pextonglobal.co.uk</div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <div>© 2026 Pexton Global Limited.</div>
          <div className="text-[#FFC928]">Built for commercial and domestic construction services.</div>
        </div>
      </div>
    </footer>
  );
}
