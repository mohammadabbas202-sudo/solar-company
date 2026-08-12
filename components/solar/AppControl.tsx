import { Activity, BellRing, Gauge, Leaf, Zap } from "lucide-react";

export function AppControl() {
  return (
    <section className="bg-[#f4efe7] py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="mb-12 max-w-3xl">
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-[#5d7166]">
            App control
          </p>
          <h2 className="text-4xl font-light leading-none tracking-[-0.06em] text-[#121a17] md:text-6xl">
            Energy, simplified.
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2px] border border-[#d7d0c3] bg-[#f8f5f0] p-6 md:p-8">
            <div className="mb-8 flex items-center justify-between border-b border-[#e6e0d5] pb-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#5d7166]">This week</p>
                <p className="mt-2 text-3xl font-light tracking-[-0.05em] text-[#101916]">£86.20 saved</p>
              </div>
              <div className="rounded-full border border-[#d8d0c4] bg-white px-3 py-2 text-[10px] uppercase tracking-[0.2em] text-[#1d2d2b]">
                Live
              </div>
            </div>

            <div className="mb-8 grid gap-5 md:grid-cols-3">
              <div className="border border-[#e2d8c8] bg-white p-4">
                <Gauge className="mb-4 text-[#183c34]" size={18} />
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#65766f]">Production</p>
                <p className="mt-2 text-2xl font-light tracking-[-0.04em] text-[#121a17]">184 kWh</p>
              </div>
              <div className="border border-[#e2d8c8] bg-white p-4">
                <Leaf className="mb-4 text-[#183c34]" size={18} />
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#65766f]">CO₂ avoided</p>
                <p className="mt-2 text-2xl font-light tracking-[-0.04em] text-[#121a17]">1.2 t</p>
              </div>
              <div className="border border-[#e2d8c8] bg-white p-4">
                <Zap className="mb-4 text-[#183c34]" size={18} />
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#65766f]">Battery</p>
                <p className="mt-2 text-2xl font-light tracking-[-0.04em] text-[#121a17]">76%</p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                ["Home consumption", "38%"],
                ["EV charging", "24%"],
                ["Export to grid", "18%"],
                ["Battery reserve", "20%"],
              ].map(([label, value]) => (
                <div key={label}>
                  <div className="mb-2 flex items-center justify-between text-sm text-[#1f2d2b]">
                    <span>{label}</span>
                    <span>{value}</span>
                  </div>
                  <div className="h-px w-full bg-[#e5dfd5]">
                    <div
                      className="h-px bg-[#183c34]"
                      style={{ width: value }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2px] border border-[#d7d0c3] bg-white p-6">
              <Activity className="mb-4 text-[#183c34]" size={22} />
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#5d7166]">Performance</p>
              <p className="mt-3 text-4xl font-light tracking-[-0.08em] text-[#111918]">98.3%</p>
              <p className="mt-3 text-sm leading-7 text-[#52615d]">
                Stable generation and connected monitoring for day-to-day control.
              </p>
            </div>

            <div className="rounded-[2px] border border-[#d7d0c3] bg-[#1e2e2a] p-6 text-[#f3eee6]">
              <BellRing className="mb-4 text-[#dfe9e3]" size={20} />
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#dfe9e3]/70">Alerts</p>
              <p className="mt-3 text-2xl font-light tracking-[-0.04em] text-white">Battery at 76%</p>
              <p className="mt-3 text-sm leading-7 text-[#dfe9e3]/80">
                Smart reminders and system insights help you use energy more efficiently.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
