import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#e3dccd] bg-[#f4efe7]">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3 md:px-8">
        <div>
          <div className="mb-5 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.18em] text-[#1d2d2b]">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1d2d2b]/20 bg-white text-[9px] uppercase">
              SP
            </span>
            Solar Panel Installers UK
          </div>
          <p className="max-w-xs text-sm leading-7 text-[#4d5f5b]">
            Premium solar, storage and EV charging solutions for homes and businesses across the UK.
          </p>
        </div>

        <div>
          <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#5d7166]">
            Explore
          </p>
          <ul className="space-y-3 text-sm text-[#1d2d2b]">
            <li><Link href="#solar-panels">Solar Panels</Link></li>
            <li><Link href="#battery-storage">Battery Storage</Link></li>
            <li><Link href="#ev-charging">EV Charging</Link></li>
            <li><Link href="#commercial">Commercial</Link></li>
          </ul>
        </div>

        <div>
          <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#5d7166]">
            Contact
          </p>
          <ul className="space-y-3 text-sm text-[#1d2d2b]">
            <li><a href="mailto:hello@solarpanelinstallers.co.uk">hello@solarpanelinstallers.co.uk</a></li>
            <li><a href="tel:+442080000000">020 8000 0000</a></li>
            <li>Serving homes and businesses across the UK</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[#e3dccd] px-6 py-4 text-center text-xs uppercase tracking-[0.2em] text-[#5d7166] md:px-8">
        © 2026 Solar Panel Installers UK
      </div>
    </footer>
  );
}
