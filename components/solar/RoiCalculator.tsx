"use client";

import { useMemo, useState } from "react";

const currency = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  maximumFractionDigits: 0,
});

type Segment = "Domestic" | "Commercial";

export function RoiCalculator() {
  const [segment, setSegment] = useState<Segment>("Domestic");
  const [bill, setBill] = useState(180);
  const [roofSize, setRoofSize] = useState(40);
  const [battery, setBattery] = useState(1);
  const [postcode, setPostcode] = useState("PE1");

  const results = useMemo(() => {
    const systemFactor = segment === "Domestic" ? 0.8 : 1.2;
    const sizeKw = Math.max(3, Math.min(40, (bill / 4.5) * systemFactor + (roofSize / 12) * 0.75));
    const annualGeneration = Math.max(2200, sizeKw * 1000 * 0.9 * 0.8);
    const annualSavings = Math.max(450, bill * 12 * 0.62 + battery * 180);
    const paybackPeriod = Math.max(6, (sizeKw * 1400) / annualSavings / 0.9);
    const longTermSavings = annualSavings * 20;

    return {
      systemSize: `${sizeKw.toFixed(1)} kW`,
      annualGeneration: `${Math.round(annualGeneration).toLocaleString()} kWh`,
      annualSavings: currency.format(annualSavings),
      paybackPeriod: `${paybackPeriod.toFixed(1)} years`,
      longTermSavings: currency.format(longTermSavings),
    };
  }, [segment, bill, roofSize, battery]);

  return (
    <section id="roi-calculator" className="bg-[#f7f3ed] py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="mb-12 max-w-3xl">
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-[#5d7166]">
            Estimate overview
          </p>
          <h2 className="text-4xl font-light leading-none tracking-[-0.06em] text-[#121a17] md:text-6xl">
            See Your Potential Savings.
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2px] border border-[#ddd3c5] bg-[#f4efe7] p-6 md:p-8">
            <div className="grid gap-6">
              <div>
                <label className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-[#5d7166]">
                  Property type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(["Domestic", "Commercial"] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSegment(option)}
                      className={`rounded-full border px-4 py-3 text-[10px] uppercase tracking-[0.18em] transition-colors ${
                        segment === option
                          ? "border-[#183c34] bg-[#183c34] text-[#f4efe7]"
                          : "border-[#d5cfbf] bg-white text-[#1e2a27]"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="bill" className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-[#5d7166]">
                  Monthly electricity bill
                </label>
                <input
                  id="bill"
                  type="range"
                  min={50}
                  max={500}
                  step={10}
                  value={bill}
                  onChange={(e) => setBill(Number(e.target.value))}
                  className="w-full accent-[#183c34]"
                />
                <div className="mt-2 flex items-center justify-between text-sm text-[#445751]">
                  <span>£50</span>
                  <span className="text-base font-medium text-[#1b2d2a]">£{bill}</span>
                  <span>£500</span>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="postcode" className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-[#5d7166]">
                    Postcode
                  </label>
                  <input
                    id="postcode"
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    className="w-full border border-[#d8d1c4] bg-white px-4 py-3 text-sm text-[#1b2d2a] outline-none transition focus:border-[#183c34]"
                    placeholder="PE1"
                  />
                </div>
                <div>
                  <label htmlFor="roof" className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-[#5d7166]">
                    Roof size (m²)
                  </label>
                  <input
                    id="roof"
                    type="number"
                    min={10}
                    max={200}
                    value={roofSize}
                    onChange={(e) => setRoofSize(Number(e.target.value) || 0)}
                    className="w-full border border-[#d8d1c4] bg-white px-4 py-3 text-sm text-[#1b2d2a] outline-none transition focus:border-[#183c34]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="battery" className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-[#5d7166]">
                  Battery storage
                </label>
                <input
                  id="battery"
                  type="range"
                  min={0}
                  max={3}
                  step={1}
                  value={battery}
                  onChange={(e) => setBattery(Number(e.target.value))}
                  className="w-full accent-[#183c34]"
                />
                <div className="mt-2 flex items-center justify-between text-sm text-[#445751]">
                  <span>No battery</span>
                  <span className="text-base font-medium text-[#1b2d2a]">{battery} unit{battery === 1 ? "" : "s"}</span>
                  <span>3 units</span>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[2px] border border-[#ddd3c5] bg-[#101917] p-6 text-[#f3efe8] md:p-8">
            <div className="flex items-center justify-between border-b border-[#233330] pb-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#c5d3d0]">Potential estimate</p>
                <p className="mt-2 text-3xl font-light tracking-[-0.05em] text-white">{results.systemSize}</p>
              </div>
              <div className="rounded-full border border-[#475c59] bg-[#1a2a28] px-3 py-2 text-[10px] uppercase tracking-[0.2em] text-[#e9f1ee]">
                {postcode || "Area"}
              </div>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="border border-[#233330] bg-[#15221f] p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#c5d3d0]">Annual generation</p>
                <p className="mt-3 text-2xl font-light tracking-[-0.04em] text-white">{results.annualGeneration}</p>
              </div>
              <div className="border border-[#233330] bg-[#15221f] p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#c5d3d0]">Annual savings</p>
                <p className="mt-3 text-2xl font-light tracking-[-0.04em] text-white">{results.annualSavings}</p>
              </div>
              <div className="border border-[#233330] bg-[#15221f] p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#c5d3d0]">Payback period</p>
                <p className="mt-3 text-2xl font-light tracking-[-0.04em] text-white">{results.paybackPeriod}</p>
              </div>
              <div className="border border-[#233330] bg-[#15221f] p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#c5d3d0]">Long-term savings</p>
                <p className="mt-3 text-2xl font-light tracking-[-0.04em] text-white">{results.longTermSavings}</p>
              </div>
            </div>

            <p className="mt-6 text-sm leading-7 text-[#b6c6c1]">
              Estimates are indicative and based on typical roof conditions, energy use and system assumptions. They are not guaranteed outcomes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
