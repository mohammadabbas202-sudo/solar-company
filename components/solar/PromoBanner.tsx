import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function PromoBanner() {
  return (
    <section className="border-y border-[#e7e0d4] bg-[#f4f0e8]">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-5 text-center md:flex-row md:items-center md:justify-between md:text-left">
        <p className="text-sm uppercase tracking-[0.18em] text-[#586660] md:text-[11px]">
          Premium solar systems for homes and businesses across the UK
        </p>
        <Link
          href="#lead-capture"
          className="inline-flex items-center justify-center gap-2 text-sm font-medium text-[#183c34] transition-transform duration-300 hover:translate-x-1"
        >
          Claim a personalised estimate
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
