import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CleanAesthetic() {
  return (
    <section className="bg-[#f3efe8] py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <SectionHeading
          eyebrow="Aesthetic design"
          title="Solar Should Look As Good As It Performs."
          description="Low-profile panels, thoughtful placement and discreet cabling help preserve the look of the property while delivering dependable power."
          align="center"
        />

        <div className="mt-12 overflow-hidden rounded-[2px] border border-[#ded5c5] bg-[#e9e2d7]">
          <Image
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1500&q=80"
            alt="Luxury modern home with sleek solar roof design"
            width={1500}
            height={1000}
            className="h-[520px] w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
