import { BatteryCharging, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function BatteryStorage() {
  return (
    <section id="battery-storage" className="bg-[#0d1211] py-24 text-[#f7f0e6] md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="grid items-end gap-12 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <SectionHeading
              eyebrow="Battery storage"
              title="When The Grid Goes Down, Your Home Doesn't Have To."
              description="Store the sunshine. Use it when you need it. Smart battery systems keep essentials running, reduce peak-time costs and support greater energy independence."
            />
          </div>
          <div className="flex justify-end">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#8aa29a]/30 bg-[#121c1a] px-4 py-3 text-[10px] uppercase tracking-[0.2em] text-[#dfe8e4]">
              <BatteryCharging size={16} />
              Energy resilience
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          <div className="border border-[#24322f] bg-[#101817] p-7">
            <ShieldCheck className="mb-6 text-[#d5e6e2]" size={26} />
            <p className="text-2xl font-light tracking-[-0.05em] text-white">Backup</p>
            <p className="mt-4 text-base leading-7 text-[#b9c7c3]">
              Keep critical circuits and essentials running during outages with stored energy.
            </p>
          </div>
          <div className="border border-[#24322f] bg-[#101817] p-7">
            <BatteryCharging className="mb-6 text-[#d5e6e2]" size={26} />
            <p className="text-2xl font-light tracking-[-0.05em] text-white">Savings</p>
            <p className="mt-4 text-base leading-7 text-[#b9c7c3]">
              Shift stored solar energy to times when grid prices are highest and reduce peak demand.
            </p>
          </div>
          <div className="border border-[#24322f] bg-[#101817] p-7">
            <div className="mb-6 text-2xl text-[#d5e6e2]">24/7</div>
            <p className="text-2xl font-light tracking-[-0.05em] text-white">Visibility</p>
            <p className="mt-4 text-base leading-7 text-[#b9c7c3]">
              Monitor solar generation and battery use in real time with intuitive app control.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
