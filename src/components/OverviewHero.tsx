import React from "react";
import { Currency } from "../types";
import { ScrollReveal } from "./ScrollReveal";
import { DailyFocusTracker } from "./DailyFocusTracker";
import { Sparkles, IndianRupee, DollarSign, Rocket, CheckCircle2, TrendingUp, Shield, Cpu, ChevronRight, Zap, MessageSquare } from "lucide-react";

interface OverviewHeroProps {
  currency: Currency;
  setActiveTab: (tab: string) => void;
}

export const OverviewHero: React.FC<OverviewHeroProps> = ({ currency, setActiveTab }) => {
  return (
    <div className="space-y-8 select-none">
      {/* Top Banner Alert (Apple Glass style) */}
      <ScrollReveal delay={0}>
        <div className="apple-glass rounded-3xl p-6 sm:p-8 relative overflow-hidden border border-white/15">
          <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-gradient-to-tr from-amber-500 to-orange-500 text-black font-bold rounded-2xl shrink-0 mt-1 shadow-lg shadow-amber-500/20">
                <Zap className="h-6 w-6" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-400">17-Year-Old Indian Student Blueprint</span>
                  <span className="text-zinc-600">•</span>
                  <span className="text-xs opacity-70 font-medium">Updated for 2026 AI Economy</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-current tracking-tight mt-1">
                  How Much Can You Earn Selling AI Models in India as a Student?
                </h1>
                <p className="text-xs sm:text-sm text-zinc-300 dark:text-zinc-300 opacity-90 mt-2 max-w-2xl leading-relaxed">
                  As a solo junior web developer at 17, you can earn <strong className="text-amber-400">₹30,000 to ₹150,000+ per month ($400 - $2,000 USD)</strong> in India by selling custom AI web applications, local business chatbots, and monthly retainers using model APIs like <span className="font-bold">Gemini 3.6 Flash</span>.
                </p>
              </div>
            </div>
            <button
              onClick={() => setActiveTab("calculator")}
              className="w-full lg:w-auto px-6 py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs shadow-xl shadow-amber-500/20 transition-all hover:scale-105 flex items-center justify-center space-x-2 shrink-0"
            >
              <span>Simulate Your Earnings</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </ScrollReveal>

      {/* Persistent Daily Focus Tracker */}
      <DailyFocusTracker currency={currency} />

      {/* Realistic Income Matrix Cards */}
      <ScrollReveal delay={0.1}>
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-black text-current flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-amber-400" />
                <span>Realistic Monthly Income Roadmap (India 2026)</span>
              </h2>
              <p className="text-xs opacity-70">Based on 15-20 hours/week while studying in school or college</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Level 1 */}
            <div className="apple-glass-card rounded-3xl p-6 flex flex-col justify-between hover:border-white/20 transition-all">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-500 border border-emerald-500/30">
                    Phase 1: First 30 Days
                  </span>
                  <span className="text-xs opacity-70 font-medium">1-2 Clients</span>
                </div>
                <h3 className="text-2xl font-black text-current">
                  {currency === "INR" ? "₹15,000 - ₹35,000" : "$200 - $450"}
                  <span className="text-xs opacity-60 font-normal"> / month</span>
                </h3>
                <p className="text-xs opacity-80 mt-2.5 leading-relaxed">
                  Building simple AI Lead Chatbots & landing pages for local coaching centers, gyms, or stores using Gemini 3.6 Flash.
                </p>
              </div>
              <ul className="mt-6 pt-4 border-t border-black/10 dark:border-white/10 space-y-2 text-xs opacity-75">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span>15-20 hours total time commitment</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span>Payments direct to UPI or Minor Account</span>
                </li>
              </ul>
            </div>

            {/* Level 2 - Featured */}
            <div className="apple-glass-card-active rounded-3xl p-6 relative flex flex-col justify-between">
              <div className="absolute top-0 right-0 bg-gradient-to-r from-amber-500 to-orange-500 text-black text-[10px] font-black px-3 py-1 rounded-bl-2xl rounded-tr-3xl uppercase tracking-wider">
                Target Goal
              </div>
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-amber-500/20 text-amber-500 dark:text-amber-300 border border-amber-500/40">
                    Phase 2: Months 2-4
                  </span>
                  <span className="text-xs opacity-70 font-medium">3-5 Clients</span>
                </div>
                <h3 className="text-2xl font-black text-amber-500 dark:text-amber-300">
                  {currency === "INR" ? "₹50,000 - ₹100,000" : "$650 - $1,300"}
                  <span className="text-xs opacity-60 font-normal"> / month</span>
                </h3>
                <p className="text-xs opacity-80 mt-2.5 leading-relaxed">
                  Adding monthly maintenance retainers (₹4,000/mo per client) + selling document Q&A portals & e-commerce AI advisors.
                </p>
              </div>
              <ul className="mt-6 pt-4 border-t border-black/10 dark:border-white/10 space-y-2 text-xs opacity-90">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                  <span>₹20,000/mo steady recurring retainers</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                  <span>Upwork/Fiverr USD gigs alongside Indian leads</span>
                </li>
              </ul>
            </div>

            {/* Level 3 */}
            <div className="apple-glass-card rounded-3xl p-6 flex flex-col justify-between hover:border-white/20 transition-all">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-purple-500/15 text-purple-400 border border-purple-500/30">
                    Phase 3: Months 6-12
                  </span>
                  <span className="text-xs opacity-70 font-medium">Scaled Freelancer</span>
                </div>
                <h3 className="text-2xl font-black text-current">
                  {currency === "INR" ? "₹150,000 - ₹250,000+" : "$2,000 - $3,200+"}
                  <span className="text-xs opacity-60 font-normal"> / month</span>
                </h3>
                <p className="text-xs opacity-80 mt-2.5 leading-relaxed">
                  Building Micro-SaaS tools, custom Gemini API automation pipelines for US/EU clients, and managing 10+ retainer clients.
                </p>
              </div>
              <ul className="mt-6 pt-4 border-t border-black/10 dark:border-white/10 space-y-2 text-xs opacity-75">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-purple-400 shrink-0" />
                  <span>Financial independence before university</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-purple-400 shrink-0" />
                  <span>High profit margins (&gt;90% net profit)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Core Highlights Grid */}
      <ScrollReveal delay={0.2}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="apple-glass-card p-5 rounded-2xl flex items-start space-x-3.5">
            <div className="p-2.5 bg-blue-500/15 text-blue-400 rounded-xl shrink-0 border border-blue-500/20">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-black text-current">Top Model: Gemini 3.6 Flash</h4>
              <p className="text-[11px] opacity-70 mt-1 leading-normal">
                Generous free tier & $0.075/1M tokens. Highly profitable to resell to clients!
              </p>
            </div>
          </div>

          <div className="apple-glass-card p-5 rounded-2xl flex items-start space-x-3.5">
            <div className="p-2.5 bg-emerald-500/15 text-emerald-400 rounded-xl shrink-0 border border-emerald-500/20">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-black text-current">Minor Legal Setup</h4>
              <p className="text-[11px] opacity-70 mt-1 leading-normal">
                UPI + Guardian Bank Account. Zero GST registration needed up to ₹20 Lakhs/yr!
              </p>
            </div>
          </div>

          <div className="apple-glass-card p-5 rounded-2xl flex items-start space-x-3.5">
            <div className="p-2.5 bg-amber-500/15 text-amber-400 rounded-xl shrink-0 border border-amber-500/20">
              <Rocket className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-black text-current">Fast Client Closing</h4>
              <p className="text-[11px] opacity-70 mt-1 leading-normal">
                Pitch local coaching, doctors & stores on WhatsApp with live 60-sec video demos.
              </p>
            </div>
          </div>

          <div className="apple-glass-card p-5 rounded-2xl flex items-start space-x-3.5">
            <div className="p-2.5 bg-purple-500/15 text-purple-400 rounded-xl shrink-0 border border-purple-500/20">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-black text-current">AI Pitch Generator</h4>
              <p className="text-[11px] opacity-70 mt-1 leading-normal">
                Use our built-in tool to generate custom client proposals & cold outreach emails.
              </p>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Quick Launchpad Buttons */}
      <ScrollReveal delay={0.25}>
        <div className="apple-glass-card rounded-3xl p-6">
          <h3 className="text-sm font-black text-current mb-4">Where Should You Start Right Now?</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              onClick={() => setActiveTab("news-courses")}
              className="p-5 rounded-2xl apple-glass hover:bg-black/5 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-left transition-all group border-amber-500/30"
            >
              <div className="flex items-center justify-between text-amber-500 dark:text-amber-400 mb-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider">News & Videos</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
              <p className="text-xs font-bold text-current">AI News & YouTube Courses</p>
              <p className="text-[11px] opacity-70 mt-1">US market trends & multilingual tutorials</p>
            </button>

            <button
              onClick={() => setActiveTab("roadmap")}
              className="p-5 rounded-2xl apple-glass hover:bg-black/5 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-left transition-all group"
            >
              <div className="flex items-center justify-between text-indigo-500 dark:text-indigo-400 mb-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider">Step-by-Step</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
              <p className="text-xs font-bold text-current">Read 0-to-1 Master Roadmap</p>
              <p className="text-[11px] opacity-70 mt-1">Bank accounts, age 17 rules & tech stack</p>
            </button>

            <button
              onClick={() => setActiveTab("models")}
              className="p-5 rounded-2xl apple-glass hover:bg-black/5 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-left transition-all group"
            >
              <div className="flex items-center justify-between text-emerald-500 dark:text-emerald-400 mb-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider">Model Analysis</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
              <p className="text-xs font-bold text-current">Compare AI Models to Sell</p>
              <p className="text-[11px] opacity-70 mt-1">Gemini vs Claude vs GPT-4o profit margins</p>
            </button>

            <button
              onClick={() => setActiveTab("pitch")}
              className="p-5 rounded-2xl apple-glass hover:bg-black/5 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-left transition-all group"
            >
              <div className="flex items-center justify-between text-purple-500 dark:text-purple-400 mb-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider">AI Powered</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
              <p className="text-xs font-bold text-current">Generate Live Client Pitch</p>
              <p className="text-[11px] opacity-70 mt-1">Create cold outreach & pricing proposals</p>
            </button>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
};
