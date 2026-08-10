import React, { useState } from "react";
import { Currency, PitchResult } from "../types";
import { FileText, Sparkles, Send, Copy, Check, Loader2, AlertCircle, MessageSquare, Mail, ShieldAlert, Zap, IndianRupee, DollarSign } from "lucide-react";

interface PitchGeneratorProps {
  currency: Currency;
}

export const PitchGenerator: React.FC<PitchGeneratorProps> = ({ currency }) => {
  const [clientType, setClientType] = useState<string>("Coaching Institute in Delhi / Kota");
  const [targetMarket, setTargetMarket] = useState<string>("India (Tier-1/Tier-2 City)");
  const [techStack, setTechStack] = useState<string>("React + Express + Gemini 3.6 Flash API");
  const [budgetTier, setBudgetTier] = useState<string>("₹20,000 - ₹40,000 INR ($250 - $500 USD)");
  const [languagePreference, setLanguagePreference] = useState<string>("Professional Hinglish + English");

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [pitchResult, setPitchResult] = useState<PitchResult | null>(null);

  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [copiedWhatsApp, setCopiedWhatsApp] = useState<boolean>(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/generate-pitch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientType,
          targetMarket,
          techStack,
          budgetTier,
          currency,
          languagePreference,
        }),
      });

      const json = await res.json();
      if (!res.ok || json.error) {
        throw new Error(json.error || "Failed to generate pitch");
      }

      setPitchResult(json.data);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "An unexpected error occurred. Please check your Gemini API key.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, type: "email" | "whatsapp") => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedWhatsApp(true);
      setTimeout(() => setCopiedWhatsApp(false), 2000);
    }
  };

  const presetClients = [
    { label: "Coaching Institute", value: "Coaching Institute in Delhi/Kota (IIT JEE/NEET)" },
    { label: "Dental Clinic", value: "Local Dental & Cosmetic Surgery Clinic" },
    { label: "Real Estate Broker", value: "Real Estate Agency in Gurgaon/Bangalore" },
    { label: "CA / Tax Consultant", value: "Chartered Accountant (CA) Office in Mumbai" },
    { label: "E-commerce Brand", value: "Shopify D2C Brand selling fashion in India" },
    { label: "US Startup Lead", value: "US SaaS Founder looking for AI Web App MVP" },
  ];

  return (
    <div className="space-y-8 select-none">
      {/* Header */}
      <div className="apple-glass rounded-3xl p-6 sm:p-8 border border-white/15">
        <div className="flex items-center space-x-3 mb-2">
          <div className="p-3 bg-gradient-to-tr from-indigo-500 to-purple-600 text-white rounded-2xl shadow-lg shadow-indigo-500/20">
            <Sparkles className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">AI Client Pitch & Proposal Generator</h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Powered by Gemini 3.6 Flash. Input client details to get a high-converting pitch script, WhatsApp message in Hinglish, and custom proposal scope!
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Inputs Column (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <form onSubmit={handleGenerate} className="apple-glass-card rounded-3xl p-6 space-y-5 border border-white/10">
            <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center space-x-2">
              <Zap className="h-4 w-4 text-amber-400" />
              <span>Target Lead Details</span>
            </h3>

            {/* Presets */}
            <div>
              <label className="text-xs text-zinc-400 block mb-2 font-medium">Quick Presets:</label>
              <div className="flex flex-wrap gap-1.5">
                {presetClients.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setClientType(preset.value)}
                    className="px-3 py-1 rounded-full apple-glass hover:bg-white/10 text-zinc-300 text-[10px] font-bold border border-white/10 transition-all"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Client Business Type */}
            <div>
              <label className="text-xs text-zinc-300 block mb-1.5 font-bold">Client Industry / Business:</label>
              <input
                type="text"
                value={clientType}
                onChange={(e) => setClientType(e.target.value)}
                placeholder="e.g. Local Coaching Center, Gym, Law Firm"
                className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/30 transition-all"
                required
              />
            </div>

            {/* Target Market */}
            <div>
              <label className="text-xs text-zinc-300 block mb-1.5 font-bold">Location / Market:</label>
              <input
                type="text"
                value={targetMarket}
                onChange={(e) => setTargetMarket(e.target.value)}
                placeholder="e.g. India (Jaipur, Delhi, Mumbai, or Global US)"
                className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/30 transition-all"
              />
            </div>

            {/* Budget Tier */}
            <div>
              <label className="text-xs text-zinc-300 block mb-1.5 font-bold">Target Budget Range:</label>
              <select
                value={budgetTier}
                onChange={(e) => setBudgetTier(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500/60 transition-all cursor-pointer"
              >
                <option value="₹15,000 - ₹25,000 INR ($200 - $300 USD)">Starter: ₹15,000 - ₹25,000 INR ($200 - $300)</option>
                <option value="₹25,000 - ₹50,000 INR ($350 - $650 USD)">Standard: ₹25,000 - ₹50,000 INR ($350 - $650)</option>
                <option value="₹50,000 - ₹100,000 INR ($700 - $1,300 USD)">Premium: ₹50,000 - ₹100,000 INR ($700 - $1,300)</option>
              </select>
            </div>

            {/* Tone / Language */}
            <div>
              <label className="text-xs text-zinc-300 block mb-1.5 font-bold">Message Language/Tone:</label>
              <select
                value={languagePreference}
                onChange={(e) => setLanguagePreference(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500/60 transition-all cursor-pointer"
              >
                <option value="Professional Hinglish + English (Standard Indian Business)">Hinglish + English (Best for Indian Clients)</option>
                <option value="Formal English (Standard Business)">Formal English (Best for Corporate & Global US Clients)</option>
                <option value="Casual & Fast-paced Pitch">Casual & Fast-paced (Best for Startup Founders)</option>
              </select>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-full bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs shadow-xl shadow-amber-500/20 transition-all flex items-center justify-center space-x-2 disabled:opacity-50 hover:scale-[1.02]"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-black" />
                  <span>Gemini 3.6 Flash Crafting Pitch...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 text-black" />
                  <span>Generate Customized Proposal & Pitch</span>
                </>
              )}
            </button>
          </form>

          {error && (
            <div className="apple-glass border border-rose-500/30 p-4 rounded-2xl text-xs text-rose-300 flex items-start space-x-2">
              <AlertCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Generated Results Column (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {pitchResult ? (
            <div className="space-y-6">
              {/* Proposal Overview Box */}
              <div className="apple-glass-card rounded-3xl p-6 sm:p-8 space-y-4 border border-white/10">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-[10px] font-black text-amber-400 uppercase tracking-widest">
                    AI Proposed Solution
                  </span>
                  <span className="text-[10px] font-bold text-emerald-300 bg-emerald-500/15 px-3 py-0.5 rounded-full border border-emerald-500/30">
                    Model: {pitchResult.aiModelToSell}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-black text-white tracking-tight">{pitchResult.proposedSolution.headline}</h3>
                  <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                    {pitchResult.proposedSolution.description}
                  </p>
                </div>

                {/* Scope & Pain Points Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="apple-glass p-4 rounded-2xl border border-white/10 space-y-2">
                    <h4 className="text-[10px] font-black text-rose-400 uppercase tracking-widest">Client Pain Points Addressed:</h4>
                    <ul className="space-y-1.5 text-xs text-zinc-300">
                      {pitchResult.clientPainPoints.map((pt, i) => (
                        <li key={i} className="flex items-start space-x-1.5">
                          <span className="text-rose-400 font-bold">•</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="apple-glass p-4 rounded-2xl border border-white/10 space-y-2">
                    <h4 className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Proposed Features:</h4>
                    <ul className="space-y-1.5 text-xs text-zinc-300">
                      {pitchResult.featureScope.map((f, i) => (
                        <li key={i} className="flex items-start space-x-1.5">
                          <span className="text-emerald-400 font-bold">✓</span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Pricing Box */}
                <div className="apple-glass rounded-2xl border border-amber-500/30 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-black text-amber-400 uppercase tracking-widest">Recommended Client Pricing:</span>
                    <div className="text-xl font-black text-white mt-0.5">
                      {pitchResult.recommendedPricing.upfrontFee} Upfront
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-indigo-300 font-bold block">
                      Retainer: {pitchResult.recommendedPricing.monthlyRetainer}
                    </span>
                    <span className="text-[11px] text-zinc-400">
                      Delivery: {pitchResult.recommendedPricing.deliveryTime}
                    </span>
                  </div>
                </div>
              </div>

              {/* WhatsApp / Instagram DM Script (Hinglish / Indian Business) */}
              <div className="apple-glass-card rounded-3xl p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black text-emerald-400 uppercase tracking-widest flex items-center space-x-2">
                    <MessageSquare className="h-4 w-4" />
                    <span>WhatsApp / Instagram DM Pitch Script</span>
                  </h4>
                  <button
                    onClick={() => copyToClipboard(pitchResult.whatsappScript, "whatsapp")}
                    className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs font-bold border border-emerald-500/30 transition-all"
                  >
                    {copiedWhatsApp ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedWhatsApp ? "Copied!" : "Copy WhatsApp Msg"}</span>
                  </button>
                </div>

                <div className="apple-glass p-4 rounded-2xl border border-white/10 text-xs font-mono text-zinc-200 whitespace-pre-wrap leading-relaxed">
                  {pitchResult.whatsappScript}
                </div>
              </div>

              {/* Cold Email Script */}
              <div className="apple-glass-card rounded-3xl p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black text-indigo-400 uppercase tracking-widest flex items-center space-x-2">
                    <Mail className="h-4 w-4" />
                    <span>Cold Email Proposal Template</span>
                  </h4>
                  <button
                    onClick={() => copyToClipboard(pitchResult.coldEmailScript, "email")}
                    className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 text-xs font-bold border border-indigo-500/30 transition-all"
                  >
                    {copiedEmail ? <Check className="h-3.5 w-3.5 text-indigo-400" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedEmail ? "Copied!" : "Copy Email"}</span>
                  </button>
                </div>

                <div className="apple-glass p-4 rounded-2xl border border-white/10 text-xs font-mono text-zinc-200 whitespace-pre-wrap leading-relaxed">
                  {pitchResult.coldEmailScript}
                </div>
              </div>

              {/* Objection Handling */}
              <div className="apple-glass-card rounded-3xl p-6 space-y-3">
                <h4 className="text-xs font-black text-amber-400 uppercase tracking-widest flex items-center space-x-2">
                  <ShieldAlert className="h-4 w-4" />
                  <span>Objection Handling Tactics for this Client:</span>
                </h4>

                <div className="space-y-3">
                  {pitchResult.objectionHandling.map((obj, i) => (
                    <div key={i} className="apple-glass p-4 rounded-2xl border border-white/10 space-y-1.5">
                      <p className="text-xs font-bold text-rose-400">❓ Client Objection: "{obj.objection}"</p>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        💡 <strong className="text-emerald-400">Your Winning Response:</strong> {obj.response}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="apple-glass-card rounded-3xl p-12 text-center flex flex-col items-center justify-center space-y-3 border border-dashed border-white/20">
              <div className="p-4 bg-zinc-800 text-zinc-400 rounded-2xl">
                <FileText className="h-8 w-8" />
              </div>
              <h3 className="text-base font-bold text-white">No Pitch Generated Yet</h3>
              <p className="text-xs text-zinc-400 max-w-sm">
                Fill out the lead details on the left and click "Generate Customized Proposal & Pitch" to create your cold emails, WhatsApp messages, and pricing scope.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
