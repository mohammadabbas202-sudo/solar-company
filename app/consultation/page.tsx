import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ConsultationPage() {
  return (
    <main className="min-h-screen bg-[#f4efe7] text-[#121a17]">
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-8 md:py-28">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#5d7166]">
          <ArrowRight size={14} className="rotate-180" />
          Back to home
        </Link>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2px] border border-[#d9d0c0] bg-[#f7f3ee] p-8">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#5d7166]">Consultation</p>
            <h1 className="mt-5 text-5xl font-light leading-none tracking-[-0.07em] text-[#121a17] md:text-6xl">
              Let&apos;s Build Your Energy Future.
            </h1>
            <p className="mt-6 max-w-md text-base leading-7 text-[#52615d]">
              Discover the right solar, battery and EV setup for your property. We will guide you through your options with no pressure and no unnecessary jargon.
            </p>

            <div className="mt-10 space-y-5">
              <div className="border-t border-[#e0d9cf] pt-5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#5d7166]">Energy goals</p>
                <p className="mt-3 text-xl font-light tracking-[-0.04em] text-[#1a2a27]">
                  Power your home from the roof above it.
                </p>
              </div>
              <div className="border-t border-[#e0d9cf] pt-5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#5d7166]">Control</p>
                <p className="mt-3 text-xl font-light tracking-[-0.04em] text-[#1a2a27]">
                  Turn sunlight into energy you control.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[2px] border border-[#d9d0c0] bg-white p-6 md:p-8">
            <div className="mb-8">
              <div className="mb-4 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#5d7166]">
                <span>Step 1 of 3</span>
                <span>33%</span>
              </div>
              <div className="h-px w-full bg-[#e2d9cd]">
                <div className="h-px w-1/3 bg-[#183c34]" />
              </div>
            </div>

            <form className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <label className="text-sm text-[#1d2d2b] md:col-span-2">
                  <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-[#5d7166]">Property type</span>
                  <select className="w-full border border-[#d7cfbf] bg-[#f7f3ee] px-4 py-3 text-sm text-[#1d2d2b] outline-none focus:border-[#183c34]">
                    <option>Detached house</option>
                    <option>Semi-detached house</option>
                    <option>Terraced house</option>
                    <option>Flat / apartment</option>
                    <option>Commercial property</option>
                  </select>
                </label>

                <label className="text-sm text-[#1d2d2b] md:col-span-2">
                  <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-[#5d7166]">Services required</span>
                  <select className="w-full border border-[#d7cfbf] bg-[#f7f3ee] px-4 py-3 text-sm text-[#1d2d2b] outline-none focus:border-[#183c34]">
                    <option>Solar panels</option>
                    <option>Battery storage</option>
                    <option>EV charging</option>
                    <option>Solar + battery</option>
                    <option>Commercial installation</option>
                  </select>
                </label>

                <label className="text-sm text-[#1d2d2b]">
                  <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-[#5d7166]">Postcode</span>
                  <input className="w-full border border-[#d7cfbf] bg-[#f7f3ee] px-4 py-3 text-sm text-[#1d2d2b] outline-none focus:border-[#183c34]" placeholder="PE1" />
                </label>

                <label className="text-sm text-[#1d2d2b]">
                  <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-[#5d7166]">Name</span>
                  <input className="w-full border border-[#d7cfbf] bg-[#f7f3ee] px-4 py-3 text-sm text-[#1d2d2b] outline-none focus:border-[#183c34]" placeholder="Your name" />
                </label>

                <label className="text-sm text-[#1d2d2b]">
                  <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-[#5d7166]">Email</span>
                  <input type="email" className="w-full border border-[#d7cfbf] bg-[#f7f3ee] px-4 py-3 text-sm text-[#1d2d2b] outline-none focus:border-[#183c34]" placeholder="you@example.com" />
                </label>

                <label className="text-sm text-[#1d2d2b]">
                  <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-[#5d7166]">Phone</span>
                  <input className="w-full border border-[#d7cfbf] bg-[#f7f3ee] px-4 py-3 text-sm text-[#1d2d2b] outline-none focus:border-[#183c34]" placeholder="07123 456789" />
                </label>

                <label className="text-sm text-[#1d2d2b] md:col-span-2">
                  <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-[#5d7166]">Preferred consultation date/time</span>
                  <input type="datetime-local" className="w-full border border-[#d7cfbf] bg-[#f7f3ee] px-4 py-3 text-sm text-[#1d2d2b] outline-none focus:border-[#183c34]" />
                </label>
              </div>

              <button type="submit" className="mt-2 inline-flex items-center gap-3 rounded-full bg-[#183c34] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#f5f0e8]">
                Schedule My Consultation
                <ArrowRight size={15} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
