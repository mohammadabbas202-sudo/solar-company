const specs = [
  { label: "Design", value: "Tailored to the roof shape, orientation and energy goals" },
  { label: "Performance", value: "Estimated output based on property conditions and usage patterns" },
  { label: "Warranty", value: "Terms vary by product and installation scope" },
  { label: "Inverter", value: "Selected to suit system size and monitoring preferences" },
  { label: "Battery", value: "Optional storage solution based on household or business needs" },
  { label: "Installation", value: "Professional installation planned around your property and timeline" },
];

export function Specs() {
  return (
    <section className="bg-[#f3efe8] py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="mb-10 max-w-3xl">
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-[#5d7166]">
            System summary
          </p>
          <h2 className="text-4xl font-light leading-none tracking-[-0.06em] text-[#121a17] md:text-6xl">
            Built around your property.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {specs.map((spec) => (
            <div key={spec.label} className="min-h-[180px] border border-[#d9d0c0] bg-[#f8f5f0] p-6">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#5d7166]">{spec.label}</p>
              <p className="mt-5 text-xl font-light leading-8 tracking-[-0.04em] text-[#1a2a27]">
                {spec.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
