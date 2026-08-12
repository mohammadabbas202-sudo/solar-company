"use client";

import { FormEvent, useState } from "react";
import { ArrowRight } from "lucide-react";

export function LeadCapture() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="lead-capture" className="bg-[#121a17] py-24 text-[#f3efe7] md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-[#dfe8e4]">
              Free solar estimate
            </p>
            <h2 className="text-4xl font-light leading-none tracking-[-0.06em] text-white md:text-6xl">
              Get personalised guidance.
            </h2>
            <p className="mt-6 max-w-md text-base leading-7 text-[#c5d2cf]">
              Share your details and we will help you understand the right solar, battery and EV setup for your property.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="rounded-[2px] border border-[#2a3a36] bg-[#182522] p-5 md:p-8">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="text-sm text-[#e2ece9]">
                <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-[#c0d0cc]">Name</span>
                <input required className="w-full border border-[#344a45] bg-[#101918] px-4 py-3 text-sm text-white outline-none placeholder:text-[#8aa29a] focus:border-[#dfeae5]" placeholder="Your name" />
              </label>
              <label className="text-sm text-[#e2ece9]">
                <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-[#c0d0cc]">Email</span>
                <input required type="email" className="w-full border border-[#344a45] bg-[#101918] px-4 py-3 text-sm text-white outline-none placeholder:text-[#8aa29a] focus:border-[#dfeae5]" placeholder="you@example.com" />
              </label>
              <label className="text-sm text-[#e2ece9]">
                <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-[#c0d0cc]">Phone</span>
                <input required className="w-full border border-[#344a45] bg-[#101918] px-4 py-3 text-sm text-white outline-none placeholder:text-[#8aa29a] focus:border-[#dfeae5]" placeholder="07123 456789" />
              </label>
              <label className="text-sm text-[#e2ece9]">
                <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-[#c0d0cc]">Postcode</span>
                <input required className="w-full border border-[#344a45] bg-[#101918] px-4 py-3 text-sm text-white outline-none placeholder:text-[#8aa29a] focus:border-[#dfeae5]" placeholder="SW1A 1AA" />
              </label>
              <label className="text-sm text-[#e2ece9] md:col-span-2">
                <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-[#c0d0cc]">Property type</span>
                <select className="w-full border border-[#344a45] bg-[#101918] px-4 py-3 text-sm text-white outline-none focus:border-[#dfeae5]">
                  <option>Detached house</option>
                  <option>Semi-detached house</option>
                  <option>Terraced house</option>
                  <option>Flat / apartment</option>
                  <option>Commercial property</option>
                </select>
              </label>
              <label className="text-sm text-[#e2ece9] md:col-span-2">
                <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-[#c0d0cc]">Optional message</span>
                <textarea rows={4} className="w-full resize-none border border-[#344a45] bg-[#101918] px-4 py-3 text-sm text-white outline-none placeholder:text-[#8aa29a] focus:border-[#dfeae5]" placeholder="Tell us a bit about your goals or property." />
              </label>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#f3efe7] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#101918] transition-transform duration-300 hover:-translate-y-0.5"
            >
              {submitted ? "Request received" : "Get My Solar Estimate"}
              {!submitted ? <ArrowRight size={15} /> : null}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
