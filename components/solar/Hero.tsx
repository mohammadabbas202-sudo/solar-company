import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative isolate min-h-[90vh] overflow-hidden bg-[#0d1211] text-[#f4efe7]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1800&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(35,49,45,0.4),_transparent_38%),linear-gradient(90deg,rgba(8,10,10,0.82),rgba(8,10,10,0.35),rgba(8,10,10,0.12))]" />

      <div className="relative mx-auto flex min-h-[90vh] max-w-7xl items-end px-6 pb-16 pt-32 md:px-8 lg:pb-24">
        <div className="max-w-3xl">
          <div className="mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#d8e5e1]/80">
            <span className="h-px w-12 bg-[#d8e5e1]/80" />
            Solar panel installers UK
          </div>

          <h1 className="max-w-2xl text-5xl font-light leading-[0.95] tracking-[-0.07em] text-white md:text-7xl xl:text-[7rem]">
            Power Your Home. Own Your Energy.
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-[#e3dfd7]/80 md:text-xl">
            Premium solar, battery storage and EV charging designed to reduce energy costs and
            give you greater control of your power.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href="/consultation" className="!px-7 !py-4 !text-[11px] !tracking-[0.18em]">
              Schedule a Consultation
            </Button>
            <Link
              href="#roi-calculator"
              className="inline-flex items-center gap-3 rounded-full border border-[#d9d3c7]/60 bg-transparent px-7 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-white/5"
            >
              <Play size={16} className="fill-current" />
              Calculate Your Savings
            </Link>
          </div>

          <div className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-white/15 pt-6 text-left">
            <div>
              <div className="text-2xl font-light tracking-[-0.05em] text-white">£0</div>
              <div className="mt-2 text-[10px] uppercase tracking-[0.2em] text-[#d7d0c3]/70">
                upfront cost
              </div>
            </div>
            <div>
              <div className="text-2xl font-light tracking-[-0.05em] text-white">20+</div>
              <div className="mt-2 text-[10px] uppercase tracking-[0.2em] text-[#d7d0c3]/70">
                years design
              </div>
            </div>
            <div>
              <div className="text-2xl font-light tracking-[-0.05em] text-white">24/7</div>
              <div className="mt-2 text-[10px] uppercase tracking-[0.2em] text-[#d7d0c3]/70">
                energy insight
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-1/2 h-px w-[85%] -translate-x-1/2 bg-white/20" />
    </section>
  );
}
