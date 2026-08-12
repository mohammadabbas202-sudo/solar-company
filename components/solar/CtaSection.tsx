import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function CtaSection() {
  return (
    <section className="bg-[#111918] py-24 text-[#f4efe7] md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 text-center md:px-8 lg:flex-row lg:text-left">
        <div className="max-w-2xl">
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-[#dfe8e4]">
            The next step
          </p>
          <h2 className="text-4xl font-light leading-none tracking-[-0.06em] text-white md:text-6xl">
            Ready To Own Your Energy?
          </h2>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row">
          <Link
            href="/consultation"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f4efe7] px-7 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#101918] transition-transform duration-300 hover:-translate-y-0.5"
          >
            Schedule a Consultation
            <ArrowRight size={16} />
          </Link>
          <Link
            href="#roi-calculator"
            className="inline-flex items-center justify-center rounded-full border border-[#d9d3c7]/40 bg-transparent px-7 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#f4efe7] transition-colors duration-300 hover:bg-white/5"
          >
            Calculate Your Savings
          </Link>
        </div>
      </div>
    </section>
  );
}
