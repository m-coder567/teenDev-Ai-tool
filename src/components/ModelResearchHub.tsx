import React, { useState } from "react";
import { Currency } from "../types";
import { AI_MODELS } from "../data/aiModelsData";
import { ScrollReveal } from "./ScrollReveal";
import {
  Cpu,
  TrendingUp,
  BookOpen,
  Zap,
  DollarSign,
  IndianRupee,
  BarChart3,
  Copy,
  Check,
  Code2,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  Search,
  Filter,
  Layers,
  ArrowUpRight,
  HelpCircle,
  Lightbulb,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid,
  Cell,
} from "recharts";

interface ModelResearchHubProps {
  currency: Currency;
  setActiveTab: (tab: string) => void;
}

export const ModelResearchHub: React.FC<ModelResearchHubProps> = ({ currency, setActiveTab }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [monthlyQueries, setMonthlyQueries] = useState<number>(12000);
  const [retainerFeeINR, setRetainerFeeINR] = useState<number>(5000);
  const [retainerFeeUSD, setRetainerFeeUSD] = useState<number>(65);
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const exchangeRateUSDToINR = 86;

  // Calculate revenue and API cost for each model based on monthly query volume
  const revenueChartData = AI_MODELS.map((model) => {
    // Avg query: 500 input tokens + 350 output tokens
    const totalInputM = (monthlyQueries * 500) / 1000000;
    const totalOutputM = (monthlyQueries * 350) / 1000000;

    const apiCostUSD = totalInputM * model.inputCostPer1M + totalOutputM * model.outputCostPer1M;
    const apiCostINR = apiCostUSD * exchangeRateUSDToINR;

    const grossRevenueUSD = retainerFeeUSD;
    const grossRevenueINR = retainerFeeINR;

    const currentRevenue = currency === "INR" ? grossRevenueINR : grossRevenueUSD;
    const currentCost = currency === "INR" ? Math.round(apiCostINR) : Math.round(apiCostUSD * 100) / 100;
    const netProfit = Math.max(0, currentRevenue - currentCost);
    const profitMargin = currentRevenue > 0 ? Math.round((netProfit / currentRevenue) * 100) : 0;

    return {
      id: model.id,
      name: model.name,
      provider: model.provider,
      revenue: currentRevenue,
      apiCost: currentCost,
      netProfit: netProfit,
      margin: profitMargin,
      inputCostPer1M: model.inputCostPer1M,
      outputCostPer1M: model.outputCostPer1M,
    };
  });

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2000);
  };

  const modelDocsExtra = {
    "gemini-3.6-flash": {
      contextWindow: "1,000,000+ Tokens",
      latency: "~350ms (Ultra Fast)",
      trendScore: "98/100 (🔥 Top Trending)",
      docUrl: "https://ai.google.dev/gemini-api/docs",
      sdkInstall: "npm install @google/genai",
      codeSnippet: `import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateClientBotResponse(userMsg: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3.6-flash",
    contents: userMsg,
    config: {
      systemInstruction: "You are a helpful customer support bot for a local gym.",
    },
  });
  return response.text;
}`,
    },
    "gemini-3.1-pro": {
      contextWindow: "2,000,000+ Tokens",
      latency: "~850ms (Deep Reasoning)",
      trendScore: "94/100 (🧠 Enterprise Favorite)",
      docUrl: "https://ai.google.dev/gemini-api/docs",
      sdkInstall: "npm install @google/genai",
      codeSnippet: `import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeLegalDocument(pdfBuffer: Buffer) {
  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro",
    contents: [
      { inlineData: { mimeType: "application/pdf", data: pdfBuffer.toString("base64") } },
      "Summarize critical risk clauses and payment terms in JSON format.",
    ],
  });
  return response.text;
}`,
    },
    "claude-3-5-sonnet": {
      contextWindow: "200,000 Tokens",
      latency: "~600ms (High Accuracy)",
      trendScore: "92/100 (✍️ Creative Copy Leader)",
      docUrl: "https://docs.anthropic.com/",
      sdkInstall: "npm install @anthropic-ai/sdk",
      codeSnippet: `import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function generateAgencyCopy(prompt: string) {
  const msg = await anthropic.messages.create({
    model: "claude-3-5-sonnet-20241022",
    max_tokens: 1024,
    messages: [{ role: "user", content: prompt }],
  });
  return msg.content[0].text;
}`,
    },
    "gpt-4o": {
      contextWindow: "128,000 Tokens",
      latency: "~500ms (Recognized Standard)",
      trendScore: "90/100 (🌐 Mass Market Leader)",
      docUrl: "https://platform.openai.com/docs/",
      sdkInstall: "npm install openai",
      codeSnippet: `import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function askGpt4oMini(question: string) {
  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: question }],
  });
  return completion.choices[0].message.content;
}`,
    },
    "deepseek-v3-r1": {
      contextWindow: "64,000 Tokens",
      latency: "~900ms (Logic Heavy)",
      trendScore: "95/100 (🚀 Ultra Budget Hype)",
      docUrl: "https://api-docs.deepseek.com/",
      sdkInstall: "npm install openai",
      codeSnippet: `import OpenAI from "openai";

const openRouter = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
});

export async function runDeepSeekReasoning(query: string) {
  const res = await openRouter.chat.completions.create({
    model: "deepseek/deepseek-r1",
    messages: [{ role: "user", content: query }],
  });
  return res.choices[0].message.content;
}`,
    },
    "llama-3-3-70b": {
      contextWindow: "128,000 Tokens",
      latency: "~250ms (Groq Powered)",
      trendScore: "88/100 (🔒 Privacy First)",
      docUrl: "https://console.groq.com/docs/quickstart",
      sdkInstall: "npm install groq-sdk",
      codeSnippet: `import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function fastLlamaInference(prompt: string) {
  const chatCompletion = await groq.chat.completions.create({
    messages: [{ role: "user", content: prompt }],
    model: "llama-3.3-70b-versatile",
  });
  return chatCompletion.choices[0]?.message?.content;
}`,
    },
  };

  const filteredModels = AI_MODELS.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.bestFor.toLowerCase().includes(searchQuery.toLowerCase());

    if (selectedCategory === "All") return matchesSearch;
    if (selectedCategory === "High Profit Margin") return matchesSearch && m.resalePotential === "High Margin";
    if (selectedCategory === "Premium High-Ticket") return matchesSearch && m.resalePotential === "Premium High-Ticket";
    if (selectedCategory === "Ultra Budget") return matchesSearch && m.resalePotential === "Ultra Budget";
    return matchesSearch;
  });

  return (
    <div className="space-y-8 select-none">
      {/* Header Banner */}
      <ScrollReveal delay={0}>
        <div className="apple-glass rounded-3xl p-6 sm:p-8 border border-black/10 dark:border-white/15 relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="flex items-center space-x-2 text-xs font-bold text-amber-500 dark:text-amber-400 uppercase tracking-widest mb-1.5">
                <Cpu className="h-4 w-4" />
                <span>AI Models Research & Documentation Hub</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-current tracking-tight">
                2026 AI Model Trends & Revenue Analytics
              </h2>
              <p className="text-xs sm:text-sm opacity-75 mt-1 max-w-2xl leading-relaxed">
                Analyze token pricing, API latency, market demand trends, and exact monthly profit margins when reselling AI solutions to local clients.
              </p>
            </div>

            <div className="flex items-center space-x-3 shrink-0">
              <div className="apple-glass px-4 py-2 rounded-2xl border border-emerald-500/30 text-emerald-500 dark:text-emerald-300 flex items-center space-x-2 text-xs font-bold">
                <Sparkles className="h-4 w-4 text-emerald-500" />
                <span>Top Pick: Gemini 3.6 Flash (95% Net Profit)</span>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* SECTION 1: Interactive Revenue & Profit Margin Comparison Chart */}
      <ScrollReveal delay={0.1}>
        <div className="apple-glass-card rounded-3xl p-6 sm:p-8 space-y-6 border border-black/10 dark:border-white/15 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-black/10 dark:border-white/10 pb-5">
            <div>
              <div className="flex items-center space-x-2 text-xs font-extrabold text-amber-500 dark:text-amber-400 uppercase tracking-widest">
                <BarChart3 className="h-4 w-4" />
                <span>Interactive Revenue Simulator</span>
              </div>
              <h3 className="text-xl font-black text-current tracking-tight mt-1">
                Net Monthly Profit per AI Model (Resell Margin Analysis)
              </h3>
              <p className="text-xs opacity-70 mt-0.5">
                Adjust monthly client chat volume and retainer fees to see which AI model maximizes your net profit.
              </p>
            </div>

            {/* Interactive Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 apple-glass p-4 rounded-2xl border border-black/10 dark:border-white/10 shrink-0">
              {/* Slider 1: Monthly Chat Queries */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold">
                  <span className="opacity-80">Monthly Chat Queries:</span>
                  <span className="text-amber-500 dark:text-amber-400 font-black">
                    {monthlyQueries.toLocaleString()} / mo
                  </span>
                </div>
                <input
                  type="range"
                  min={3000}
                  max={50000}
                  step={1000}
                  value={monthlyQueries}
                  onChange={(e) => setMonthlyQueries(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer h-1.5 bg-zinc-800/20 dark:bg-zinc-800 rounded-lg"
                />
              </div>

              {/* Slider 2: Retainer Fee */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold">
                  <span className="opacity-80">Client Monthly Retainer:</span>
                  <span className="text-emerald-500 dark:text-emerald-400 font-black">
                    {currency === "INR" ? `₹${retainerFeeINR.toLocaleString("en-IN")}` : `$${retainerFeeUSD}`}
                  </span>
                </div>
                {currency === "INR" ? (
                  <input
                    type="range"
                    min={2000}
                    max={15000}
                    step={500}
                    value={retainerFeeINR}
                    onChange={(e) => setRetainerFeeINR(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-zinc-800/20 dark:bg-zinc-800 rounded-lg"
                  />
                ) : (
                  <input
                    type="range"
                    min={30}
                    max={200}
                    step={5}
                    value={retainerFeeUSD}
                    onChange={(e) => setRetainerFeeUSD(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-zinc-800/20 dark:bg-zinc-800 rounded-lg"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Recharts Bar Chart */}
          <div className="h-80 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueChartData} margin={{ top: 20, right: 20, left: 10, bottom: 25 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "currentColor", fontSize: 11, fontWeight: 700 }}
                  axisLine={{ stroke: "rgba(150,150,150,0.2)" }}
                  tickLine={false}
                  interval={0}
                  angle={-10}
                  textAnchor="end"
                />
                <YAxis
                  tickFormatter={(val) =>
                    currency === "INR"
                      ? `₹${val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val}`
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
                      const data = payload[0].payload;
                      return (
                        <div className="apple-glass-card p-4 rounded-2xl border border-black/15 dark:border-white/20 shadow-2xl text-xs space-y-2 backdrop-blur-xl">
                          <p className="font-black text-current text-sm">{label}</p>
                          <p className="text-[10px] opacity-70">Provider: {data.provider}</p>
                          <div className="space-y-1.5 pt-2 border-t border-black/10 dark:border-white/10">
                            <div className="flex justify-between space-x-4">
                              <span className="opacity-80">Gross Retainer Revenue:</span>
                              <span className="font-bold text-amber-500">
                                {currency === "INR" ? `₹${data.revenue.toLocaleString("en-IN")}` : `$${data.revenue}`}
                              </span>
                            </div>
                            <div className="flex justify-between space-x-4">
                              <span className="opacity-80">Est. API Token Cost:</span>
                              <span className="font-bold text-rose-500">
                                {currency === "INR" ? `-₹${data.apiCost.toLocaleString("en-IN")}` : `-$${data.apiCost}`}
                              </span>
                            </div>
                            <div className="flex justify-between space-x-4 pt-1 border-t border-black/10 dark:border-white/10">
                              <span className="font-bold text-emerald-500">Net Monthly Profit:</span>
                              <span className="font-black text-emerald-500">
                                {currency === "INR" ? `₹${data.netProfit.toLocaleString("en-IN")}` : `$${data.netProfit}`} ({data.margin}%)
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Legend verticalAlign="top" align="right" wrapperStyle={{ paddingBottom: "12px", fontSize: "12px" }} />
                <Bar dataKey="revenue" name="Gross Retainer Revenue" fill="#f59e0b" radius={[6, 6, 0, 0]} maxBarSize={36} />
                <Bar dataKey="apiCost" name="API Token Cost" fill="#f43f5e" radius={[6, 6, 0, 0]} maxBarSize={36} />
                <Bar dataKey="netProfit" name="Net Profit Margin" fill="#10b981" radius={[6, 6, 0, 0]} maxBarSize={36} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Model Revenue Cards Summary Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
            {revenueChartData.map((item) => (
              <div
                key={item.id}
                className={`apple-glass p-4 rounded-2xl border transition-all ${
                  item.id === "gemini-3.6-flash"
                    ? "border-emerald-500/40 bg-emerald-500/5 shadow-md"
                    : "border-black/10 dark:border-white/10"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-current">{item.name}</span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      item.margin >= 90
                        ? "bg-emerald-500/20 text-emerald-500 dark:text-emerald-300"
                        : item.margin >= 70
                        ? "bg-amber-500/20 text-amber-500 dark:text-amber-300"
                        : "bg-rose-500/20 text-rose-500 dark:text-rose-300"
                    }`}
                  >
                    {item.margin}% Profit Margin
                  </span>
                </div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-xs opacity-70">Net Monthly Profit:</span>
                  <span className="text-sm font-black text-emerald-500 dark:text-emerald-400">
                    {currency === "INR" ? `₹${item.netProfit.toLocaleString("en-IN")}` : `$${item.netProfit}`}
                  </span>
                </div>
                <div className="text-[10px] opacity-60 mt-1 flex justify-between">
                  <span>API Cost: {currency === "INR" ? `₹${item.apiCost}` : `$${item.apiCost}`}</span>
                  <span>Input: ${item.inputCostPer1M}/1M</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* SECTION 2: AI Model Documentation & Trend Research Cards */}
      <ScrollReveal delay={0.2}>
        <div className="space-y-6">
          {/* Filter and Search Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 apple-glass p-4 rounded-3xl border border-black/10 dark:border-white/10">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-2.5 h-4 w-4 opacity-50" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search models, provider, or features (e.g. Gemini, DeepSeek, Coding)..."
                className="w-full pl-10 pr-4 py-2 bg-black/5 dark:bg-black/30 border border-black/10 dark:border-white/10 rounded-2xl text-xs text-current placeholder:opacity-50 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
              <Filter className="h-4 w-4 opacity-50 shrink-0" />
              {["All", "High Profit Margin", "Premium High-Ticket", "Ultra Budget"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-amber-500 text-black shadow-md"
                      : "apple-glass text-current opacity-70 hover:opacity-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Model Detailed Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredModels.map((model) => {
              const docInfo = modelDocsExtra[model.id as keyof typeof modelDocsExtra];
              return (
                <div
                  key={model.id}
                  className={`apple-glass-card rounded-3xl p-6 sm:p-7 space-y-5 border flex flex-col justify-between transition-all ${
                    model.id === "gemini-3.6-flash"
                      ? "border-amber-500/40 shadow-xl shadow-amber-500/10"
                      : "border-black/10 dark:border-white/15"
                  }`}
                >
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-md bg-black/10 dark:bg-white/10 opacity-80">
                          {model.provider}
                        </span>
                        {docInfo && (
                          <span className="text-[10px] font-extrabold text-amber-500 dark:text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-md border border-amber-500/20">
                            {docInfo.trendScore}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] font-bold text-emerald-500 dark:text-emerald-300">
                        {model.resalePotential}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <div>
                      <h3 className="text-xl font-black text-current tracking-tight flex items-center space-x-2">
                        <span>{model.name}</span>
                        {model.id === "gemini-3.6-flash" && <Zap className="h-4 w-4 text-amber-500 fill-amber-500" />}
                      </h3>
                      <p className="text-xs opacity-80 mt-1 leading-relaxed">{model.bestFor}</p>
                    </div>

                    {/* Technical Specs Metrics */}
                    <div className="grid grid-cols-3 gap-2 text-xs font-mono apple-glass p-3 rounded-2xl border border-black/10 dark:border-white/10">
                      <div>
                        <span className="text-[9px] opacity-60 block uppercase font-bold">Input Cost</span>
                        <span className="font-bold text-current">${model.inputCostPer1M}/1M</span>
                      </div>
                      <div>
                        <span className="text-[9px] opacity-60 block uppercase font-bold">Context Window</span>
                        <span className="font-bold text-amber-500 dark:text-amber-400">{docInfo?.contextWindow || "128k"}</span>
                      </div>
                      <div>
                        <span className="text-[9px] opacity-60 block uppercase font-bold">Latency</span>
                        <span className="font-bold text-emerald-500 dark:text-emerald-400">{docInfo?.latency || model.speed}</span>
                      </div>
                    </div>

                    {/* Pitch & Pricing Strategy */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-black uppercase tracking-widest opacity-60 block">
                        Client Pitch Strategy:
                      </span>
                      <p className="text-xs italic apple-glass p-3 rounded-xl border border-black/10 dark:border-white/10 opacity-90">
                        "{model.clientPitchAngle}"
                      </p>
                    </div>

                    {/* SDK Code Integration Snippet */}
                    {docInfo && (
                      <div className="space-y-1.5 pt-1">
                        <div className="flex items-center justify-between text-[11px] font-bold">
                          <span className="flex items-center space-x-1 opacity-80">
                            <Code2 className="h-3.5 w-3.5 text-amber-500" />
                            <span>TypeScript Integration Code</span>
                          </span>
                          <button
                            onClick={() => handleCopyCode(model.id, docInfo.codeSnippet)}
                            className="text-[10px] font-bold text-amber-500 hover:underline flex items-center space-x-1 cursor-pointer"
                          >
                            {copiedCodeId === model.id ? (
                              <>
                                <Check className="h-3 w-3 text-emerald-500" />
                                <span>Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                <span>Copy Code</span>
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="bg-black/80 dark:bg-black/90 p-3 rounded-2xl text-[10px] font-mono text-emerald-400 overflow-x-auto border border-black/20 dark:border-white/10 leading-relaxed scrollbar-none">
                          <code>{docInfo.codeSnippet}</code>
                        </pre>
                      </div>
                    )}
                  </div>

                  {/* Footer CTAs */}
                  <div className="pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between gap-3">
                    {docInfo?.docUrl && (
                      <a
                        href={docInfo.docUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-bold opacity-70 hover:opacity-100 flex items-center space-x-1 cursor-pointer"
                      >
                        <span>Official API Docs</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    <button
                      onClick={() => setActiveTab("pitch")}
                      className="px-4 py-2 rounded-full bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold transition-all flex items-center space-x-1 cursor-pointer shadow-md"
                    >
                      <span>Build Pitch for {model.name}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </ScrollReveal>

      {/* SECTION 3: Student Developer Documentation Guide */}
      <ScrollReveal delay={0.25}>
        <div className="apple-glass-card rounded-3xl p-6 sm:p-8 space-y-6 border border-black/10 dark:border-white/15">
          <div className="flex items-center space-x-2 text-xs font-black text-amber-500 dark:text-amber-400 uppercase tracking-widest">
            <BookOpen className="h-4 w-4" />
            <span>Student Freelancer AI Integration Guide</span>
          </div>
          <h3 className="text-xl font-black text-current tracking-tight">
            How to Choose & Resell AI Models Profitably
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="apple-glass p-5 rounded-2xl border border-black/10 dark:border-white/10 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-500 font-black flex items-center justify-center text-sm">
                1
              </div>
              <h4 className="font-bold text-sm text-current">Always Default to Gemini 3.6 Flash</h4>
              <p className="text-xs opacity-70 leading-relaxed">
                For 90% of local client projects (gym bots, school Q&A, restaurant menus), Gemini 3.6 Flash is ultra fast and costs pennies. Charge ₹3,000/mo retainer while paying ₹100/mo API bill.
              </p>
            </div>

            <div className="apple-glass p-5 rounded-2xl border border-black/10 dark:border-white/10 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-indigo-500/20 text-indigo-500 font-black flex items-center justify-center text-sm">
                2
              </div>
              <h4 className="font-bold text-sm text-current">Keep API Keys on Express Backend</h4>
              <p className="text-xs opacity-70 leading-relaxed">
                Never embed client API keys inside React frontend code! Create server API proxy endpoints (e.g. <code>/api/chat</code>) so keys remain securely hidden on backend servers.
              </p>
            </div>

            <div className="apple-glass p-5 rounded-2xl border border-black/10 dark:border-white/10 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-500 font-black flex items-center justify-center text-sm">
                3
              </div>
              <h4 className="font-bold text-sm text-current">Pitch "Custom AI Engine" not "ChatGPT"</h4>
              <p className="text-xs opacity-70 leading-relaxed">
                Clients pay more when you frame your offer as a custom tailored business AI agent trained on their inventory and business logic rather than a generic chat wrapper.
              </p>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
};
