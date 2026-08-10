import React, { useState } from "react";
import { Currency } from "../types";
import { AI_MODELS } from "../data/aiModelsData";
import { ModelResearchHub } from "./ModelResearchHub";
import { Cpu, CheckCircle, ShieldAlert, Sparkles, ArrowUpRight, Filter, Zap, DollarSign, IndianRupee, BarChart3, BookOpen } from "lucide-react";

interface ModelsMatrixProps {
  currency: Currency;
  setActiveTab: (tab: string) => void;
}

export const ModelsMatrix: React.FC<ModelsMatrixProps> = ({ currency, setActiveTab }) => {
  const [activeSubTab, setActiveSubTab] = useState<"research" | "matrix">("research");
  const [filterProvider, setFilterProvider] = useState<string>("All");

  const providers = ["All", "Google AI Studio", "Anthropic", "OpenAI", "DeepSeek / OpenRouter", "Meta / Groq"];

  const filteredModels = filterProvider === "All"
    ? AI_MODELS
    : AI_MODELS.filter((m) => m.provider === filterProvider);

  return (
    <div className="space-y-8 select-none">
      {/* Top Section Navigation Switcher */}
      <div className="flex items-center justify-center">
        <div className="apple-glass p-1.5 rounded-full border border-black/10 dark:border-white/15 flex space-x-1 shadow-lg">
          <button
            onClick={() => setActiveSubTab("research")}
            className={`flex items-center space-x-2 px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === "research"
                ? "bg-amber-500 text-black shadow-md"
                : "opacity-70 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10"
            }`}
          >
            <BarChart3 className="h-4 w-4" />
            <span>AI Model Research, Docs & Revenue Charts</span>
          </button>
          <button
            onClick={() => setActiveSubTab("matrix")}
            className={`flex items-center space-x-2 px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === "matrix"
                ? "bg-amber-500 text-black shadow-md"
                : "opacity-70 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10"
            }`}
          >
            <Cpu className="h-4 w-4" />
            <span>Resell Matrix & Pricing Cards</span>
          </button>
        </div>
      </div>

      {activeSubTab === "research" ? (
        <ModelResearchHub currency={currency} setActiveTab={setActiveTab} />
      ) : (
        <div className="space-y-8">
          {/* Header */}
          <div className="apple-glass rounded-3xl p-6 sm:p-8 border border-black/10 dark:border-white/15">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className="flex items-center space-x-2 text-xs font-bold text-amber-500 dark:text-amber-400 uppercase tracking-widest mb-1">
                  <Cpu className="h-4 w-4" />
                  <span>Resell & Monetization Matrix</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-current tracking-tight">Top 2026 AI Models Comparison</h2>
                <p className="text-xs opacity-70 mt-1">
                  Which AI model should you deploy for clients to maximize your profit margin as a solo developer?
                </p>
              </div>

              {/* Provider Filter Pills */}
              <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
                <Filter className="h-4 w-4 opacity-50 shrink-0" />
                <div className="flex space-x-1.5">
                  {providers.map((p) => (
                    <button
                      key={p}
                      onClick={() => setFilterProvider(p)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                        filterProvider === p
                          ? "bg-amber-500 text-black shadow-md"
                          : "apple-glass opacity-70 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Recommended Choice Highlight */}
          <div className="apple-glass-card rounded-3xl p-6 sm:p-8 border border-emerald-500/30 relative overflow-hidden">
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-emerald-500/20 text-emerald-500 dark:text-emerald-300 rounded-2xl shrink-0 border border-emerald-500/30">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500 dark:text-emerald-300 bg-emerald-500/20 px-3 py-0.5 rounded-full border border-emerald-500/30">
                    #1 Recommended for Student Freelancers
                  </span>
                </div>
                <h3 className="text-xl font-black text-current tracking-tight mt-1">Gemini 3.6 Flash (Google AI Studio)</h3>
                <p className="text-xs sm:text-sm opacity-80 mt-1.5 leading-relaxed">
                  <strong>Why:</strong> Gemini 3.6 Flash offers the single best cost-to-performance ratio ($0.075 / 1M input tokens) with sub-second latency. Because the token cost is practically negligible, you can charge clients ₹3,000 - ₹5,000/month for maintenance while paying only ₹100 - ₹200 in API tokens!
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-bold">
                  <span className="text-emerald-500 dark:text-emerald-400 flex items-center space-x-1">
                    <CheckCircle className="h-4 w-4" />
                    <span>95% Net Profit Margin</span>
                  </span>
                  <span className="text-emerald-500 dark:text-emerald-400 flex items-center space-x-1">
                    <CheckCircle className="h-4 w-4" />
                    <span>Free Tier Available</span>
                  </span>
                  <span className="text-emerald-500 dark:text-emerald-400 flex items-center space-x-1">
                    <CheckCircle className="h-4 w-4" />
                    <span>Built-in Multimodal & Multilingual</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Model Comparison Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredModels.map((model) => (
              <div
                key={model.id}
                className={`apple-glass-card rounded-3xl p-6 flex flex-col justify-between transition-all ${
                  model.id === "gemini-3.6-flash"
                    ? "border-amber-500/40 shadow-xl shadow-amber-500/10"
                    : "border-black/10 dark:border-white/10"
                }`}
              >
                <div className="space-y-4">
                  {/* Header Badge */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-60">
                      {model.provider}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-3 py-0.5 rounded-full border ${
                        model.resalePotential === "High Margin"
                          ? "bg-emerald-500/15 text-emerald-500 dark:text-emerald-300 border-emerald-500/30"
                          : model.resalePotential === "Premium High-Ticket"
                          ? "bg-purple-500/15 text-purple-500 dark:text-purple-300 border-purple-500/30"
                          : "bg-blue-500/15 text-blue-500 dark:text-blue-300 border-blue-500/30"
                      }`}
                    >
                      {model.resalePotential}
                    </span>
                  </div>

                  {/* Title */}
                  <div>
                    <h3 className="text-lg font-black text-current flex items-center space-x-2 tracking-tight">
                      <span>{model.name}</span>
                      {model.id === "gemini-3.6-flash" && <Zap className="h-4 w-4 text-amber-500 fill-amber-500" />}
                    </h3>
                    <p className="text-xs opacity-70 mt-1 line-clamp-2">{model.bestFor}</p>
                  </div>

                  {/* Token Pricing Matrix */}
                  <div className="apple-glass p-3.5 rounded-2xl border border-black/10 dark:border-white/10 space-y-1.5 text-xs font-mono">
                    <div className="flex justify-between opacity-80">
                      <span>Input Token Cost (1M):</span>
                      <span className="font-bold text-current">${model.inputCostPer1M}</span>
                    </div>
                    <div className="flex justify-between opacity-80">
                      <span>Output Token Cost (1M):</span>
                      <span className="font-bold text-current">${model.outputCostPer1M}</span>
                    </div>
                    <div className="flex justify-between opacity-80 pt-1 border-t border-black/10 dark:border-white/10">
                      <span>Speed Rating:</span>
                      <span className="font-bold text-amber-500 dark:text-amber-300">{model.speed}</span>
                    </div>
                  </div>

                  {/* What to Charge Clients */}
                  <div className="space-y-1">
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-60 block">
                      Typical Client Project Pricing:
                    </span>
                    <p className="text-xs font-bold text-emerald-500 dark:text-emerald-400 apple-glass p-2.5 rounded-xl border border-emerald-500/20">
                      {currency === "INR" ? model.typicalClientCharge.inr : model.typicalClientCharge.usd}
                    </p>
                  </div>

                  {/* Pitch Angle */}
                  <div className="space-y-1">
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-60 block">
                      Winning Pitch Angle:
                    </span>
                    <p className="text-xs italic apple-glass p-3 rounded-2xl border border-black/10 dark:border-white/10 opacity-90">
                      "{model.clientPitchAngle}"
                    </p>
                  </div>
                </div>

                {/* Footer Note */}
                <div className="mt-6 pt-4 border-t border-black/10 dark:border-white/10 space-y-3">
                  <p className="text-[11px] opacity-70">
                    💡 <strong>Note:</strong> {model.notes}
                  </p>
                  <button
                    onClick={() => setActiveTab("pitch")}
                    className="w-full py-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold transition-all flex items-center justify-center space-x-1.5 shadow-md cursor-pointer"
                  >
                    <span>Generate Pitch for {model.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

