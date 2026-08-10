import React, { useState } from "react";
import { Currency } from "../types";
import { ScrollReveal } from "./ScrollReveal";
import { Calculator, IndianRupee, DollarSign, TrendingUp, Cpu, Clock, Zap, Wallet, Info, BarChart3, Layers, UserCheck } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid,
} from "recharts";

interface RevenueCalculatorProps {
  currency: Currency;
}

export const RevenueCalculator: React.FC<RevenueCalculatorProps> = ({ currency }) => {
  // Calculator States
  const [newProjectsPerMonth, setNewProjectsPerMonth] = useState<number>(2);
  const [avgProjectPriceINR, setAvgProjectPriceINR] = useState<number>(22000);
  const [avgProjectPriceUSD, setAvgProjectPriceUSD] = useState<number>(300);

  const [activeRetainerClients, setActiveRetainerClients] = useState<number>(4);
  const [retainerPriceINR, setRetainerPriceINR] = useState<number>(4000);
  const [retainerPriceUSD, setRetainerPriceUSD] = useState<number>(60);

  const [selectedModel, setSelectedModel] = useState<string>("gemini-3.6-flash");
  const [estimatedMonthlyQueries, setEstimatedMonthlyQueries] = useState<number>(10000);

  // Model token cost multiplier per 1,000 queries
  const modelCostsMap: Record<string, { costPer1kINR: number; costPer1kUSD: number; name: string }> = {
    "gemini-3.6-flash": { costPer1kINR: 5, costPer1kUSD: 0.06, name: "Gemini 3.6 Flash (Best Margin)" },
    "gemini-3.1-pro": { costPer1kINR: 35, costPer1kUSD: 0.40, name: "Gemini 3.1 Pro (Deep Reasoning)" },
    "gpt-4o-mini": { costPer1kINR: 12, costPer1kUSD: 0.15, name: "GPT-4o Mini" },
    "claude-3-5-sonnet": { costPer1kINR: 90, costPer1kUSD: 1.10, name: "Claude 3.5 Sonnet" },
  };

  const currentModelCost = modelCostsMap[selectedModel] || modelCostsMap["gemini-3.6-flash"];

  // Calculations
  const projectRevenue = currency === "INR" ? newProjectsPerMonth * avgProjectPriceINR : newProjectsPerMonth * avgProjectPriceUSD;
  const retainerRevenue = currency === "INR" ? activeRetainerClients * retainerPriceINR : activeRetainerClients * retainerPriceUSD;
  const grossMonthlyRevenue = projectRevenue + retainerRevenue;

  // Estimated API + Hosting Costs
  const totalQueriesPerMonth = activeRetainerClients * estimatedMonthlyQueries;
  const apiCost = currency === "INR"
    ? Math.round((totalQueriesPerMonth / 1000) * currentModelCost.costPer1kINR)
    : Math.round((totalQueriesPerMonth / 1000) * currentModelCost.costPer1kUSD);

  const hostingCost = 0; // Vercel / Cloud Run free tier for student projects!
  const totalExpenses = apiCost + hostingCost;

  const netMonthlyIncome = Math.max(0, grossMonthlyRevenue - totalExpenses);
  const netAnnualIncome = netMonthlyIncome * 12;

  // Estimated Hours per Week
  const hoursPerProject = 8; // 8 hours per project
  const hoursPerRetainer = 1; // 1 hour maintenance per client per month
  const totalMonthlyHours = (newProjectsPerMonth * hoursPerProject) + (activeRetainerClients * hoursPerRetainer);
  const weeklyHours = Math.round((totalMonthlyHours / 4) * 10) / 10;

  // Recharts Chart Data: Earnings by Experience Level & Project Difficulty
  const experienceTierData = [
    {
      level: "Beginner",
      subtitle: "Simple AI Lead Bots / Landing Pages",
      projectFee: currency === "INR" ? 15000 : 200,
      retainerIncome: currency === "INR" ? 8000 : 100,
      monthlyTotal: currency === "INR" ? 35000 : 450,
    },
    {
      level: "Intermediate",
      subtitle: "Doc Q&A Portals / E-Com Advisors",
      projectFee: currency === "INR" ? 35000 : 450,
      retainerIncome: currency === "INR" ? 20000 : 260,
      monthlyTotal: currency === "INR" ? 85000 : 1100,
    },
    {
      level: "Advanced",
      subtitle: "Full Micro-SaaS / Multi-Agent Workflows",
      projectFee: currency === "INR" ? 75000 : 1000,
      retainerIncome: currency === "INR" ? 48000 : 600,
      monthlyTotal: currency === "INR" ? 180000 : 2400,
    },
  ];

  const formatCurrencyVal = (value: number) => {
    if (currency === "INR") {
      return `₹${value.toLocaleString("en-IN")}`;
    }
    return `$${value.toLocaleString()}`;
  };

  return (
    <div className="space-y-8 select-none">
      {/* Header */}
      <ScrollReveal delay={0}>
        <div className="apple-glass rounded-3xl p-6 sm:p-8 border border-white/15">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-3 bg-amber-500/20 text-amber-500 dark:text-amber-300 rounded-2xl border border-amber-500/30">
              <Calculator className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-current tracking-tight">Student Freelance Earnings Simulator</h2>
              <p className="text-xs opacity-70 mt-0.5">
                Customize project volume, retainer rates, and model choice to calculate net profits in {currency === "INR" ? "Indian Rupees (₹)" : "USD ($)"}.
              </p>
            </div>
          </div>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls Column (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Section 1: One-Off Client Web Projects */}
          <ScrollReveal delay={0.1}>
            <div className="apple-glass-card rounded-3xl p-6 space-y-5">
              <h3 className="text-xs font-black text-amber-500 dark:text-amber-400 uppercase tracking-widest flex items-center space-x-2">
                <Zap className="h-4 w-4" />
                <span>1. New AI Web Projects / Month</span>
              </h3>

              {/* Slider 1: Projects count */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="opacity-80">New Client Projects Completed:</span>
                  <span className="text-amber-500 dark:text-amber-400 font-black">{newProjectsPerMonth} {newProjectsPerMonth === 1 ? "Project" : "Projects"} / mo</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={8}
                  step={1}
                  value={newProjectsPerMonth}
                  onChange={(e) => setNewProjectsPerMonth(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer h-1.5 bg-zinc-800/20 dark:bg-zinc-800 rounded-lg"
                />
                <div className="flex justify-between text-[11px] opacity-60">
                  <span>0 (Part-time student)</span>
                  <span>4 (Active)</span>
                  <span>8 (Full-time student)</span>
                </div>
              </div>

              {/* Slider 2: Project Price */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="opacity-80">Average Project Fee Charged:</span>
                  <span className="text-current font-black">
                    {currency === "INR" ? `₹${avgProjectPriceINR.toLocaleString("en-IN")}` : `$${avgProjectPriceUSD}`}
                  </span>
                </div>
                {currency === "INR" ? (
                  <input
                    type="range"
                    min={10000}
                    max={80000}
                    step={2000}
                    value={avgProjectPriceINR}
                    onChange={(e) => setAvgProjectPriceINR(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer h-1.5 bg-zinc-800/20 dark:bg-zinc-800 rounded-lg"
                  />
                ) : (
                  <input
                    type="range"
                    min={150}
                    max={1200}
                    step={25}
                    value={avgProjectPriceUSD}
                    onChange={(e) => setAvgProjectPriceUSD(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer h-1.5 bg-zinc-800/20 dark:bg-zinc-800 rounded-lg"
                  />
                )}
                <div className="flex justify-between text-[11px] opacity-60">
                  <span>{currency === "INR" ? "₹10k (Simple Bot)" : "$150"}</span>
                  <span>{currency === "INR" ? "₹25k (Standard AI Site)" : "$350"}</span>
                  <span>{currency === "INR" ? "₹80k (Full App MVP)" : "$1,200"}</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Section 2: Recurring Retainers */}
          <ScrollReveal delay={0.15}>
            <div className="apple-glass-card rounded-3xl p-6 space-y-5">
              <h3 className="text-xs font-black text-indigo-500 dark:text-indigo-400 uppercase tracking-widest flex items-center space-x-2">
                <TrendingUp className="h-4 w-4" />
                <span>2. Monthly Client Retainers (Recurring)</span>
              </h3>

              {/* Slider 3: Retainer client count */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="opacity-80">Active Retainer Clients:</span>
                  <span className="text-indigo-500 dark:text-indigo-400 font-black">{activeRetainerClients} Clients</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={15}
                  step={1}
                  value={activeRetainerClients}
                  onChange={(e) => setActiveRetainerClients(Number(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-zinc-800/20 dark:bg-zinc-800 rounded-lg"
                />
                <div className="flex justify-between text-[11px] opacity-60">
                  <span>0 Clients</span>
                  <span>5 Clients</span>
                  <span>15 Clients</span>
                </div>
              </div>

              {/* Slider 4: Retainer Price */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="opacity-80">Monthly Retainer per Client:</span>
                  <span className="text-current font-black">
                    {currency === "INR" ? `₹${retainerPriceINR.toLocaleString("en-IN")}/mo` : `$${retainerPriceUSD}/mo`}
                  </span>
                </div>
                {currency === "INR" ? (
                  <input
                    type="range"
                    min={2000}
                    max={12000}
                    step={500}
                    value={retainerPriceINR}
                    onChange={(e) => setRetainerPriceINR(Number(e.target.value))}
                    className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-zinc-800/20 dark:bg-zinc-800 rounded-lg"
                  />
                ) : (
                  <input
                    type="range"
                    min={30}
                    max={180}
                    step={5}
                    value={retainerPriceUSD}
                    onChange={(e) => setRetainerPriceUSD(Number(e.target.value))}
                    className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-zinc-800/20 dark:bg-zinc-800 rounded-lg"
                  />
                )}
              </div>
            </div>
          </ScrollReveal>

          {/* Section 3: AI Model Selection & Token API Expenses */}
          <ScrollReveal delay={0.2}>
            <div className="apple-glass-card rounded-3xl p-6 space-y-4">
              <h3 className="text-xs font-black text-emerald-500 dark:text-emerald-400 uppercase tracking-widest flex items-center space-x-2">
                <Cpu className="h-4 w-4" />
                <span>3. AI Model Choice & Token Expense</span>
              </h3>

              <div>
                <label className="text-xs opacity-80 block mb-2 font-medium">Select Model Deployed for Clients:</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {Object.entries(modelCostsMap).map(([key, item]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedModel(key)}
                      className={`p-3.5 rounded-2xl text-left border text-xs font-bold transition-all cursor-pointer ${
                        selectedModel === key
                          ? "bg-emerald-500/15 border-emerald-500 text-emerald-600 dark:text-emerald-300 shadow-lg shadow-emerald-500/10"
                          : "apple-glass border-black/10 dark:border-white/10 text-current opacity-70 hover:opacity-100"
                      }`}
                    >
                      <div className="font-black text-current">{item.name}</div>
                      <div className="text-[10px] opacity-70 mt-1 font-mono">
                        Est. API Cost: {currency === "INR" ? `₹${item.costPer1kINR} / 1k chats` : `$${item.costPer1kUSD} / 1k chats`}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="opacity-80">Avg Monthly Chat Queries / Client:</span>
                  <span className="text-emerald-500 dark:text-emerald-400 font-bold">{estimatedMonthlyQueries.toLocaleString()} messages</span>
                </div>
                <input
                  type="range"
                  min={2000}
                  max={30000}
                  step={1000}
                  value={estimatedMonthlyQueries}
                  onChange={(e) => setEstimatedMonthlyQueries(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-zinc-800/20 dark:bg-zinc-800 rounded-lg"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Results Summary Card Column (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <ScrollReveal delay={0.25}>
            <div className="sticky top-24 apple-glass-card rounded-3xl p-6 shadow-2xl space-y-6 border border-black/10 dark:border-white/15">
              <div className="border-b border-black/10 dark:border-white/10 pb-4">
                <span className="text-[10px] font-black text-amber-500 dark:text-amber-400 uppercase tracking-widest">Calculated Projection</span>
                <h3 className="text-xl font-black text-current tracking-tight mt-1">Monthly Financial Summary</h3>
              </div>

              {/* Net Monthly Profit Big Number */}
              <div className="apple-glass rounded-2xl p-5 border border-amber-500/30">
                <span className="text-xs opacity-70 font-medium">Estimated Net Monthly Profit:</span>
                <div className="text-3xl sm:text-4xl font-black text-amber-500 dark:text-amber-300 mt-1">
                  {currency === "INR" ? `₹${netMonthlyIncome.toLocaleString("en-IN")}` : `$${netMonthlyIncome.toLocaleString()}`}
                  <span className="text-xs opacity-60 font-normal"> / mo</span>
                </div>
                <div className="text-xs text-emerald-500 dark:text-emerald-400 font-bold mt-2 flex items-center space-x-1">
                  <TrendingUp className="h-3.5 w-3.5" />
                  <span>Annualized: {currency === "INR" ? `₹${netAnnualIncome.toLocaleString("en-IN")}` : `$${netAnnualIncome.toLocaleString()}`} / year</span>
                </div>
              </div>

              {/* Income & Expense Breakdown Table */}
              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-2 border-b border-black/10 dark:border-white/10 opacity-90">
                  <span>New Project Revenue ({newProjectsPerMonth}x):</span>
                  <span className="font-bold text-current">
                    {currency === "INR" ? `+₹${projectRevenue.toLocaleString("en-IN")}` : `+$${projectRevenue}`}
                  </span>
                </div>

                <div className="flex justify-between py-2 border-b border-black/10 dark:border-white/10 opacity-90">
                  <span>Recurring Retainers ({activeRetainerClients}x):</span>
                  <span className="font-bold text-indigo-500 dark:text-indigo-400">
                    {currency === "INR" ? `+₹${retainerRevenue.toLocaleString("en-IN")}` : `+$${retainerRevenue}`}
                  </span>
                </div>

                <div className="flex justify-between py-2 border-b border-black/10 dark:border-white/10 opacity-90">
                  <span>Gross Monthly Income:</span>
                  <span className="font-bold text-emerald-500 dark:text-emerald-400">
                    {currency === "INR" ? `₹${grossMonthlyRevenue.toLocaleString("en-IN")}` : `$${grossMonthlyRevenue}`}
                  </span>
                </div>

                <div className="flex justify-between py-2 border-b border-black/10 dark:border-white/10 opacity-80">
                  <span>Model Token API Costs ({selectedModel}):</span>
                  <span className="font-bold text-rose-500 dark:text-rose-400">
                    {currency === "INR" ? `-₹${apiCost.toLocaleString("en-IN")}` : `-$${apiCost}`}
                  </span>
                </div>

                <div className="flex justify-between py-2 border-b border-black/10 dark:border-white/10 opacity-80">
                  <span>Hosting (Cloud Run / Vercel):</span>
                  <span className="font-bold text-emerald-500 dark:text-emerald-400">₹0 (Free Student Tier)</span>
                </div>
              </div>

              {/* Student Time Commitment Widget */}
              <div className="apple-glass p-4 rounded-2xl border border-black/10 dark:border-white/10 space-y-2">
                <div className="flex items-center space-x-2 text-xs font-bold text-current">
                  <Clock className="h-4 w-4 text-amber-500 dark:text-amber-400" />
                  <span>Required Weekly Time Commitment:</span>
                </div>
                <div className="text-xl font-black text-current">
                  ~{weeklyHours} Hours <span className="text-xs opacity-60 font-normal">/ week</span>
                </div>
                <p className="text-[11px] opacity-70">
                  {weeklyHours <= 15
                    ? "✅ Perfectly manageable alongside school/college classes & homework!"
                    : "⚠️ Heavy load. Consider raising prices rather than taking more projects."}
                </p>
              </div>

              {/* Pro Tip Callout */}
              <div className="text-[11px] opacity-80 apple-glass p-3.5 rounded-2xl border border-amber-500/20 flex items-start space-x-2">
                <Info className="h-4 w-4 text-amber-500 dark:text-amber-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Student Developer Tip:</strong> Gemini 3.6 Flash gives you the highest net margin because of its generous free quota and low pricing ($0.075/1M tokens).
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Earnings Projections Bar Chart (Recharts) */}
      <ScrollReveal delay={0.3}>
        <div className="apple-glass-card rounded-3xl p-6 sm:p-8 space-y-6 border border-black/10 dark:border-white/15">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2 text-xs font-bold text-amber-500 dark:text-amber-400 uppercase tracking-widest mb-1">
                <BarChart3 className="h-4 w-4" />
                <span>Benchmark Projections</span>
              </div>
              <h3 className="text-lg font-black text-current tracking-tight">
                Monthly Earnings by Experience Level & Project Complexity
              </h3>
              <p className="text-xs opacity-70 mt-1">
                Comparing standard project pricing, recurring monthly retainers, and total earning potential across student skill tiers.
              </p>
            </div>
            <div className="flex items-center space-x-2 text-xs font-bold apple-glass px-3 py-1.5 rounded-full border border-black/10 dark:border-white/10 shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
              <span>Project Fee</span>
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 inline-block ml-2" />
              <span>Retainers</span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block ml-2" />
              <span>Total Mo. Earning</span>
            </div>
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={experienceTierData}
                margin={{ top: 20, right: 20, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis
                  dataKey="level"
                  tick={{ fill: "currentColor", fontSize: 12, fontWeight: 700 }}
                  axisLine={{ stroke: "rgba(150,150,150,0.2)" }}
                  tickLine={false}
                />
                <YAxis
                  tickFormatter={(val) =>
                    currency === "INR"
                      ? `₹${val >= 1000 ? `${val / 1000}k` : val}`
                      : `$${val}`
                  }
                  tick={{ fill: "currentColor", fontSize: 11, opacity: 0.7 }}
                  axisLine={{ stroke: "rgba(150,150,150,0.2)" }}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "rgba(255,255,255,0.05)" }}
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      const item = experienceTierData.find((d) => d.level === label);
                      return (
                        <div className="apple-glass-card p-3.5 rounded-2xl border border-black/15 dark:border-white/20 shadow-xl text-xs space-y-1.5 backdrop-blur-xl">
                          <p className="font-black text-current text-sm">{label} Tier</p>
                          {item && (
                            <p className="text-[11px] opacity-70 mb-2">{item.subtitle}</p>
                          )}
                          <div className="space-y-1 pt-1 border-t border-black/10 dark:border-white/10">
                            <div className="flex justify-between items-center space-x-4">
                              <span className="text-amber-500 dark:text-amber-400 font-medium">Avg Project Fee:</span>
                              <span className="font-bold text-current">{formatCurrencyVal(Number(payload[0]?.value || 0))}</span>
                            </div>
                            <div className="flex justify-between items-center space-x-4">
                              <span className="text-indigo-500 dark:text-indigo-400 font-medium">Monthly Retainers:</span>
                              <span className="font-bold text-current">{formatCurrencyVal(Number(payload[1]?.value || 0))}</span>
                            </div>
                            <div className="flex justify-between items-center space-x-4">
                              <span className="text-emerald-500 dark:text-emerald-400 font-medium">Est. Monthly Total:</span>
                              <span className="font-bold text-emerald-500 dark:text-emerald-400">{formatCurrencyVal(Number(payload[2]?.value || 0))}</span>
                            </div>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Legend
                  verticalAlign="top"
                  align="right"
                  wrapperStyle={{ paddingBottom: "10px", fontSize: "12px" }}
                />
                <Bar
                  dataKey="projectFee"
                  name="Avg Project Fee"
                  fill="#f59e0b"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={40}
                />
                <Bar
                  dataKey="retainerIncome"
                  name="Monthly Retainers"
                  fill="#6366f1"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={40}
                />
                <Bar
                  dataKey="monthlyTotal"
                  name="Est. Monthly Total"
                  fill="#10b981"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            {experienceTierData.map((tier) => (
              <div
                key={tier.level}
                className="apple-glass p-3.5 rounded-2xl border border-black/10 dark:border-white/10 space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-current">{tier.level}</span>
                  <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                    {formatCurrencyVal(tier.monthlyTotal)}/mo
                  </span>
                </div>
                <p className="text-[11px] opacity-70 leading-tight">{tier.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
};
