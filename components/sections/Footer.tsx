export default function Footer() {
  return (
    <footer className="bg-mg-footer text-white/85">
      <div className="mx-auto max-w-7xl px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          <div className="flex items-center">
            <img
              src="/images/prexton.png"
              alt="Pexton Global logo"
              className="h-[100px] w-auto"
            />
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
            <div className="text-sm font-semibold mb-3">Company</div>
            <div className="space-y-2 text-sm text-white/70 leading-6">
              <div>PEXTON GLOBAL LIMITED</div>
              <div>Company No. 14748088 · Private limited company</div>
              <div>Registered office: 4 Moorton Park, Manchester, England, M19 2NH</div>
              <div>Incorporated: 22 March 2023</div>
              <div>✉ info@pextonglobal.co.uk</div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <div>© 2026 Pexton Global Limited.</div>
          <div className="flex items-center gap-4 text-white/60">
            <span aria-hidden>f</span>
            <span aria-hidden>◎</span>
            <span aria-hidden>♪</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
