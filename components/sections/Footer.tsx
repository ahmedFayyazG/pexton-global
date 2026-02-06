export default function Footer() {
  return (
    <footer className="bg-mg-footer text-white/85">
      <div className="mx-auto max-w-7xl px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          <div className="flex items-center">
            <img
              src="/images/mainlogo2.png"
              alt="Watan Builders logo"
              className="h-[200px] w-auto"
            />
          </div>

          <div>
            <div className="text-sm font-semibold mb-3">Services</div>
            <ul className="space-y-2 text-sm text-white/70">
              <li>• Commercial Towers</li>
              <li>• Industrial Facilities</li>
              <li>• Retail Developments</li>
              <li>• Infrastructure Works</li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-semibold mb-3">Contact</div>
            <div className="space-y-2 text-sm text-white/70">
              <div>✉ info@watanbuilders.com</div>
              <div>☎ 07702 550485</div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <div>© 2026 Watan Builders.</div>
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
