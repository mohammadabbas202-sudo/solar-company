"use client";

import { X } from "lucide-react";
import { FormEvent, useState } from "react";

export function ConsultationModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0b120f]/60 px-4 backdrop-blur-sm">
      <div className="w-full max-w-xl rounded-[2px] border border-[#d9d0c0] bg-[#f7f3ed] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.12)] md:p-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#5d7166]">Book a call</p>
            <h3 className="mt-2 text-3xl font-light tracking-[-0.05em] text-[#121a17]">Schedule a consultation</h3>
          </div>
          <button type="button" onClick={onClose} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d3cbbd] bg-white text-[#1d2d2b]" aria-label="Close consultation form">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm text-[#1d2d2b]">
              <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-[#5d7166]">Name</span>
              <input required className="w-full border border-[#d8d0c3] bg-white px-4 py-3 text-sm outline-none focus:border-[#183c34]" placeholder="Your name" />
            </label>
            <label className="text-sm text-[#1d2d2b]">
              <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-[#5d7166]">Email</span>
              <input required type="email" className="w-full border border-[#d8d0c3] bg-white px-4 py-3 text-sm outline-none focus:border-[#183c34]" placeholder="you@example.com" />
            </label>
          </div>
          <label className="block text-sm text-[#1d2d2b]">
            <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-[#5d7166]">Property type</span>
            <select className="w-full border border-[#d8d0c3] bg-white px-4 py-3 text-sm outline-none focus:border-[#183c34]">
              <option>Detached house</option>
              <option>Semi-detached house</option>
              <option>Terraced house</option>
              <option>Commercial</option>
            </select>
          </label>
          <label className="block text-sm text-[#1d2d2b]">
            <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-[#5d7166]">Services required</span>
            <select className="w-full border border-[#d8d0c3] bg-white px-4 py-3 text-sm outline-none focus:border-[#183c34]">
              <option>Solar panels</option>
              <option>Battery storage</option>
              <option>EV charging</option>
              <option>Commercial installation</option>
            </select>
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm text-[#1d2d2b]">
              <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-[#5d7166]">Postcode</span>
              <input required className="w-full border border-[#d8d0c3] bg-white px-4 py-3 text-sm outline-none focus:border-[#183c34]" placeholder="PE1" />
            </label>
            <label className="text-sm text-[#1d2d2b]">
              <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-[#5d7166]">Preferred date</span>
              <input type="date" className="w-full border border-[#d8d0c3] bg-white px-4 py-3 text-sm outline-none focus:border-[#183c34]" />
            </label>
          </div>
          <button
            type="submit"
            className="mt-2 inline-flex items-center justify-center rounded-full bg-[#183c34] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#f5f0e8]"
          >
            {submitted ? "Request sent" : "Schedule My Consultation"}
          </button>
        </form>
      </div>
    </div>
  );
}
