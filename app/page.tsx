import { AppControl } from "@/components/solar/AppControl";
import { BatteryStorage } from "@/components/solar/BatteryStorage";
import { CleanAesthetic } from "@/components/solar/CleanAesthetic";
import { CtaSection } from "@/components/solar/CtaSection";
import { GettingToPowerOn } from "@/components/solar/GettingToPowerOn";
import { Hero } from "@/components/solar/Hero";
import { LeadCapture } from "@/components/solar/LeadCapture";
import { MaximumDurability } from "@/components/solar/MaximumDurability";
import { PromoBanner } from "@/components/solar/PromoBanner";
import { RoiCalculator } from "@/components/solar/RoiCalculator";
import { SaveOnBills } from "@/components/solar/SaveOnBills";
import { Specs } from "@/components/solar/Specs";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="bg-[#f5f1e9] text-[#121a17]">
        <Hero />
        <PromoBanner />
        <SaveOnBills />
        <BatteryStorage />
        <AppControl />
        <CleanAesthetic />
        <MaximumDurability />
        <RoiCalculator />
        <GettingToPowerOn />
        <LeadCapture />
        <Specs />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}