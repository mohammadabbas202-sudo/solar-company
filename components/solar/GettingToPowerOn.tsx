const steps = [
  {
    title: "Consultation",
    description: "Discuss your energy goals, property type and eligibility with our team.",
  },
  {
    title: "Design",
    description: "We assess your roof, usage and requirements to shape a tailored system proposal.",
  },
  {
    title: "Installation",
    description: "Your system is installed by experienced professionals with clear communication at each step.",
  },
  {
    title: "Power On",
    description: "Turn sunlight into energy you control and enjoy a more resilient home.",
  },
];

export function GettingToPowerOn() {
  return (
    <section className="bg-[#f4efe7] py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="mb-12 max-w-3xl">
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-[#5d7166]">
            Simple process
          </p>
          <h2 className="text-4xl font-light leading-none tracking-[-0.06em] text-[#121a17] md:text-6xl">
            Getting To Power On.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.title} className="group border border-[#d9d0c0] bg-[#f7f3ee] p-6 transition-transform duration-300 hover:-translate-y-1">
              <div className="mb-6 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#5d7166]">0{index + 1}</span>
                <span className="h-px w-12 bg-[#c6bca9]" />
              </div>
              <p className="text-2xl font-light tracking-[-0.04em] text-[#101916]">{step.title}</p>
              <p className="mt-4 text-base leading-7 text-[#52615d]">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
