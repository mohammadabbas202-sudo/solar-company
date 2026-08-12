import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function SaveOnBills() {
  return (
    <section id="solar-panels" className="bg-[#f7f3ed] py-24 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2 md:px-8">
        <div className="order-2 md:order-1">
          <SectionHeading
            eyebrow="Lower your bills"
            title="Stop Buying All Your Power."
            description="Modern solar systems reduce your reliance on the grid, helping cut electricity costs while providing a cleaner, more controllable energy supply for your home or business."
          />
          <div className="mt-10 space-y-7 text-[#3f4d49]">
            <div>
              <p className="text-3xl font-light tracking-[-0.05em] text-[#121a17]">Lower bills</p>
              <p className="mt-2 max-w-md text-base leading-7 text-[#52615d]">
                Generate power from your roof and use it when you need it most.
              </p>
            </div>
            <div>
              <p className="text-3xl font-light tracking-[-0.05em] text-[#121a17]">More control</p>
              <p className="mt-2 max-w-md text-base leading-7 text-[#52615d]">
                Pair solar with smart battery storage and EV charging for a more resilient home.
              </p>
            </div>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <div className="relative overflow-hidden rounded-[2px] border border-[#ded5c5] bg-[#e6e0d6]">
            <Image
              src="https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80"
              alt="Modern home with solar panels installed on the roof"
              width={1200}
              height={900}
              className="h-[560px] w-full object-cover grayscale-[8%]"
            />
            <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-[#0d1211]/40 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
