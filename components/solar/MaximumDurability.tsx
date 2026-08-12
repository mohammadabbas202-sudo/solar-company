import { ArrowUpRight, ShieldCheck } from "lucide-react";

export function MaximumDurability() {
  return (
    <section className="bg-[#111918] py-24 text-[#f3efe8] md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-[0.9fr_1.1fr] md:px-8">
        <div>
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-[#dfeae5]">
            Built to last
          </p>
          <h2 className="text-4xl font-light leading-none tracking-[-0.06em] text-white md:text-6xl">
            Built For Decades, Not Seasons.
          </h2>
        </div>

        <div className="space-y-8">
          <div className="flex gap-5 border-b border-[#24322f] pb-8">
            <div className="mt-1 flex h-12 w-12 items-center justify-center rounded-full border border-[#3d4c49] bg-[#172321]">
              <ShieldCheck size={18} className="text-[#dfeae5]" />
            </div>
            <div>
              <p className="text-2xl font-light tracking-[-0.04em] text-white">Engineered for longevity</p>
              <p className="mt-3 max-w-xl text-base leading-7 text-[#b8c7c2]">
                Premium solar systems are designed to perform in demanding UK weather with durable materials and carefully planned installations.
              </p>
            </div>
          </div>

          <div className="flex gap-5 border-b border-[#24322f] pb-8">
            <div className="mt-1 flex h-12 w-12 items-center justify-center rounded-full border border-[#3d4c49] bg-[#172321]">
              <ArrowUpRight size={18} className="text-[#dfeae5]" />
            </div>
            <div>
              <p className="text-2xl font-light tracking-[-0.04em] text-white">Professional installation</p>
              <p className="mt-3 max-w-xl text-base leading-7 text-[#b8c7c2]">
                Thoughtful roof design, secure mounting and careful integration help protect the performance and appearance of your property.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
