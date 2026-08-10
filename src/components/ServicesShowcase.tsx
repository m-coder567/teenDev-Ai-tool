import React, { useState } from "react";
import { Currency } from "../types";
import { SERVICES } from "../data/servicesData";
import { Briefcase, Code, CheckCircle, Clock, ArrowRight, Sparkles, ExternalLink, IndianRupee, DollarSign } from "lucide-react";

interface ServicesShowcaseProps {
  currency: Currency;
  setActiveTab: (tab: string) => void;
}

export const ServicesShowcase: React.FC<ServicesShowcaseProps> = ({ currency, setActiveTab }) => {
  const [selectedService, setSelectedService] = useState(SERVICES[0]);

  return (
    <div className="space-y-8 select-none">
      {/* Header */}
      <div className="apple-glass rounded-3xl p-6 sm:p-8 border border-white/15">
        <div className="flex items-center space-x-3 mb-2">
          <div className="p-3 bg-amber-500/20 text-amber-300 rounded-2xl border border-amber-500/30">
            <Briefcase className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">Top 6 High-Demand AI Web Services to Sell in India</h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Pre-packaged service offerings with exact pricing, tech stacks, and client deliverables ready to pitch.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Service Cards Selector Column (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          {SERVICES.map((s) => {
            const isSelected = selectedService.id === s.id;
            return (
              <div
                key={s.id}
                onClick={() => setSelectedService(s)}
                className={`p-5 rounded-3xl border cursor-pointer transition-all ${
                  isSelected
                    ? "apple-glass-card-active border-amber-500/50 shadow-xl shadow-amber-500/10"
                    : "apple-glass-card hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-3 py-0.5 rounded-full apple-glass text-zinc-300 border border-white/10">
                    {s.difficulty} • {s.estimatedTime}
                  </span>
                  <span className="text-xs font-black text-amber-300">
                    {currency === "INR" ? `₹${s.typicalPriceINR.toLocaleString("en-IN")}` : `$${s.typicalPriceUSD}`}
                  </span>
                </div>

                <h3 className="text-sm font-black text-white mt-2.5 tracking-tight">{s.title}</h3>
                <p className="text-xs text-zinc-400 mt-1 line-clamp-1">{s.description}</p>
              </div>
            );
          })}
        </div>

        {/* Deep Dive Details Column (7 cols) */}
        <div className="lg:col-span-7">
          <div className="sticky top-24 apple-glass-card rounded-3xl p-6 sm:p-8 space-y-6 border border-white/15">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] font-black text-amber-400 uppercase tracking-widest">Selected Package</span>
                <h3 className="text-xl font-black text-white tracking-tight mt-0.5">{selectedService.title}</h3>
              </div>
              <button
                onClick={() => setActiveTab("pitch")}
                className="px-4 py-2 rounded-full bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs transition-all flex items-center space-x-1 shadow-lg shadow-amber-500/20"
              >
                <span>Pitch Package</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Description */}
            <p className="text-xs text-zinc-300 leading-relaxed apple-glass p-4 rounded-2xl border border-white/10">
              {selectedService.description}
            </p>

            {/* Target Clients & Pricing */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="apple-glass p-4 rounded-2xl border border-white/10 space-y-1">
                <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest block">Target Client Industry:</span>
                <p className="text-xs font-bold text-white">{selectedService.targetClient}</p>
              </div>

              <div className="apple-glass p-4 rounded-2xl border border-emerald-500/30 space-y-1">
                <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest block">Project Price & Monthly Retainer:</span>
                <div className="text-base font-black text-white">
                  {currency === "INR" ? `₹${selectedService.typicalPriceINR.toLocaleString("en-IN")}` : `$${selectedService.typicalPriceUSD}`}
                  <span className="text-xs text-zinc-400 font-normal"> upfront</span>
                </div>
                <div className="text-xs text-indigo-300 font-bold">
                  + {currency === "INR" ? `₹${selectedService.monthlyRetainerINR.toLocaleString("en-IN")}/mo` : `$${selectedService.monthlyRetainerUSD}/mo`} retainer
                </div>
              </div>
            </div>

            {/* Key Features */}
            <div className="space-y-2">
              <h4 className="text-xs font-black text-amber-400 uppercase tracking-widest">Key Features to Build:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedService.keyFeatures.map((feat, i) => (
                  <div key={i} className="flex items-start space-x-2 text-xs text-zinc-300 apple-glass p-3 rounded-xl border border-white/10">
                    <CheckCircle className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Tech Stack */}
            <div className="space-y-2">
              <h4 className="text-xs font-black text-indigo-400 uppercase tracking-widest">Recommended Tech Stack:</h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedService.techStack.map((tech) => (
                  <span key={tech} className="px-3 py-1 rounded-full apple-glass text-indigo-300 text-xs font-bold border border-indigo-500/30">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Client Deliverables */}
            <div className="apple-glass p-4 rounded-2xl border border-white/10 space-y-2">
              <h4 className="text-xs font-black text-emerald-400 uppercase tracking-widest">Client Deliverables List:</h4>
              <ul className="space-y-1.5 text-xs text-zinc-300">
                {selectedService.deliverables.map((d, i) => (
                  <li key={i} className="flex items-center space-x-2">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
