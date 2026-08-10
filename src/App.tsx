import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Currency } from "./types";
import { Navbar } from "./components/Navbar";
import { OverviewHero } from "./components/OverviewHero";
import { RevenueCalculator } from "./components/RevenueCalculator";
import { ModelsMatrix } from "./components/ModelsMatrix";
import { MasterRoadmap } from "./components/MasterRoadmap";
import { PitchGenerator } from "./components/PitchGenerator";
import { ServicesShowcase } from "./components/ServicesShowcase";
import { LegalAndPaymentGuide } from "./components/LegalAndPaymentGuide";
import { AINewsAndCoursesHub } from "./components/AINewsAndCoursesHub";
import { OutreachTemplatesHub } from "./components/OutreachTemplatesHub";
import { FeedbackHub } from "./components/FeedbackHub";
import { AIChatbotWidget } from "./components/AIChatbotWidget";
import { Sparkles } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("overview");
  const [currency, setCurrency] = useState<Currency>("INR");
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 selection:bg-amber-400 selection:text-black ${theme === "light" ? "light-theme" : "bg-black text-zinc-100"}`}>
      {/* Apple-style Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currency={currency}
        setCurrency={setCurrency}
        theme={theme}
        setTheme={setTheme}
      />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeTab === "overview" && (
              <OverviewHero currency={currency} setActiveTab={setActiveTab} />
            )}
            {activeTab === "news-courses" && (
              <AINewsAndCoursesHub currency={currency} setActiveTab={setActiveTab} />
            )}
            {activeTab === "calculator" && (
              <RevenueCalculator currency={currency} />
            )}
            {activeTab === "models" && (
              <ModelsMatrix currency={currency} setActiveTab={setActiveTab} />
            )}
            {activeTab === "roadmap" && <MasterRoadmap />}
            {activeTab === "pitch" && <PitchGenerator currency={currency} />}
            {activeTab === "templates" && (
              <OutreachTemplatesHub currency={currency} setActiveTab={setActiveTab} />
            )}
            {activeTab === "services" && (
              <ServicesShowcase currency={currency} setActiveTab={setActiveTab} />
            )}
            {activeTab === "legal" && <LegalAndPaymentGuide currency={currency} />}
            {activeTab === "feedback" && (
              <FeedbackHub currency={currency} setActiveTab={setActiveTab} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Interactive Floating AI Chatbot Support Widget */}
      <AIChatbotWidget
        currency={currency}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Apple-style Footer */}
      <footer className="border-t border-black/10 dark:border-white/10 bg-black/5 dark:bg-black/90 py-10 text-xs opacity-70 text-center">
        <div className="max-w-7xl mx-auto px-4 space-y-3">
          <div className="flex items-center justify-center space-x-2">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold apple-glass text-amber-500 dark:text-amber-300 border border-amber-500/20">
              Apple-Style Business OS
            </span>
            <span className="font-semibold text-xs">
              Built for 17-Year-Old Solo Student Web Developers in India 🇮🇳
            </span>
          </div>
          <p className="text-[11px] max-w-xl mx-auto opacity-75">
            Powered by Gemini 3.6 Flash & Google AI Studio • Includes Live Interactive AI Chatbot Mentor & High-Converting Client Pitch Generator.
          </p>
        </div>
      </footer>

      {/* Vercel Speed Insights */}
      <SpeedInsights />
    </div>
  );
}
