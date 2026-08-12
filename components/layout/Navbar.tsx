"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

const navItems = [
  { label: "Solar Panels", href: "#solar-panels" },
  { label: "Battery Storage", href: "#battery-storage" },
  { label: "EV Charging", href: "#ev-charging" },
  { label: "Commercial", href: "#commercial" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#f4efe7]/70 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-8">
        <Link href="/" className="flex items-center gap-3 text-sm font-medium tracking-[0.14em] text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/5 text-[9px] uppercase text-white">
            SP
          </span>
          <span className={scrolled ? "text-[#1a2a27]" : "text-white"}>Solar Panel Installers UK</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`text-sm transition-colors ${
                scrolled ? "text-[#263833] hover:text-[#0d1d1d]" : "text-white/80 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:block">
          <Button href="/consultation" variant={scrolled ? "primary" : "secondary"} className="!px-5 !py-3 !text-[10px] !tracking-[0.18em]">
            Schedule a Consultation
          </Button>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/10 text-white md:hidden"
          onClick={() => setMobileOpen((current) => !current)}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {mobileOpen ? (
        <div className="border-t border-white/10 bg-[#f4efe7]/95 px-6 py-5 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm text-[#1a2a27]"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/consultation" className="mt-2 inline-flex items-center justify-center rounded-full bg-[#183c34] px-5 py-3 text-[10px] uppercase tracking-[0.18em] text-[#f5f0e8]">
              Schedule a Consultation
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
