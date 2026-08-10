import React, { useState } from "react";
import { ROADMAP_STEPS } from "../data/roadmapData";
import { ScrollReveal } from "./ScrollReveal";
import { Route, CheckCircle, Circle, ChevronDown, ChevronUp, Sparkles, Shield, Code, DollarSign, Send, Award, Info } from "lucide-react";

export const MasterRoadmap: React.FC = () => {
  const [expandedStep, setExpandedStep] = useState<number>(1);
  const [completedItems, setCompletedItems] = useState<Record<string, boolean>>({});

  const toggleItem = (itemText: string) => {
    setCompletedItems((prev) => ({ ...prev, [itemText]: !prev[itemText] }));
  };

  const totalActions = ROADMAP_STEPS.reduce((acc, step) => acc + step.actionItems.length, 0);
  const completedCount = Object.values(completedItems).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / totalActions) * 100);

  return (
    <div className="space-y-8 select-none">
      {/* Header & Overall Progress Bar */}
      <ScrollReveal delay={0}>
        <div className="apple-glass rounded-3xl p-6 sm:p-8 border border-white/15 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-widest mb-1">
                <Route className="h-4 w-4" />
                <span>Step-by-Step Blueprint</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-current tracking-tight">0-to-1 Freelance Roadmap for 17yo Web Devs in India</h2>
              <p className="text-xs opacity-70 mt-1">
                Complete actionable path from opening minor bank accounts & UPI to closing your first ₹50,000+ client deals.
              </p>
            </div>

            {/* Progress Circle */}
            <div className="apple-glass p-4 rounded-2xl border border-black/10 dark:border-white/10 flex items-center space-x-4 shrink-0">
              <div className="text-right">
                <span className="text-[10px] opacity-60 uppercase tracking-widest font-black block">Action Progress</span>
                <span className="text-base font-black text-amber-500 dark:text-amber-400">{completedCount} / {totalActions} Done</span>
              </div>
              <div className="h-11 w-11 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center font-extrabold text-xs text-amber-500 dark:text-amber-300">
                {progressPercent}%
              </div>
            </div>
          </div>

          {/* Linear Progress Bar */}
          <div className="w-full bg-zinc-900/10 dark:bg-zinc-900 rounded-full h-2 overflow-hidden border border-black/10 dark:border-white/10">
            <div
              className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-300 h-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </ScrollReveal>

      {/* Accordion List of Roadmap Steps */}
      <div className="space-y-4">
        {ROADMAP_STEPS.map((step, index) => {
          const isExpanded = expandedStep === step.stepNumber;
          const stepDone = step.actionItems.every((item) => completedItems[item.text]);

          return (
            <ScrollReveal key={step.stepNumber} delay={index * 0.05}>
              <div
                className={`apple-glass-card rounded-3xl transition-all overflow-hidden border ${
                  isExpanded
                    ? "border-amber-500/50 shadow-xl shadow-amber-500/5 apple-glass-card-active"
                    : stepDone
                    ? "border-emerald-500/30"
                    : "border-black/10 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20"
                }`}
              >
                {/* Step Header */}
                <button
                  onClick={() => setExpandedStep(isExpanded ? 0 : step.stepNumber)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-center space-x-4">
                    <div
                      className={`h-11 w-11 rounded-2xl flex items-center justify-center font-black text-sm shrink-0 transition-all ${
                        stepDone
                          ? "bg-emerald-500 text-black shadow-lg shadow-emerald-500/20"
                          : isExpanded
                          ? "bg-amber-500 text-black shadow-lg shadow-amber-500/20"
                          : "apple-glass text-current border border-black/10 dark:border-white/10"
                      }`}
                    >
                      {stepDone ? "✓" : `0${step.stepNumber}`}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] font-black text-amber-500 dark:text-amber-400 uppercase tracking-widest">
                          {step.timeframe}
                        </span>
                        <span className="opacity-40">•</span>
                        <span className="text-[10px] font-bold opacity-70 apple-glass px-2.5 py-0.5 rounded-full border border-black/10 dark:border-white/10">
                          {step.category}
                        </span>
                      </div>
                      <h3 className="text-base font-black text-current mt-1 tracking-tight">{step.title}</h3>
                      <p className="text-xs opacity-70 mt-0.5 hidden sm:block">{step.shortDesc}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 shrink-0">
                    {stepDone && (
                      <span className="hidden sm:inline-flex items-center text-xs font-bold text-emerald-500 bg-emerald-500/15 px-3 py-1 rounded-full border border-emerald-500/30">
                        Completed
                      </span>
                    )}
                    {isExpanded ? (
                      <ChevronUp className="h-5 w-5 text-amber-500 dark:text-amber-400" />
                    ) : (
                      <ChevronDown className="h-5 w-5 opacity-40" />
                    )}
                  </div>
                </button>

                {/* Step Content */}
                {isExpanded && (
                  <div className="p-6 pt-0 border-t border-black/10 dark:border-white/10 space-y-6">
                    {/* Detailed Step Explanations */}
                    <div className="space-y-3 pt-4">
                      <h4 className="text-xs font-black uppercase tracking-widest opacity-80">Detailed Instructions:</h4>
                      <div className="space-y-2">
                        {step.details.map((detail, idx) => (
                          <div key={idx} className="flex items-start space-x-2.5 text-xs opacity-90 leading-relaxed apple-glass p-3.5 rounded-2xl border border-black/10 dark:border-white/10">
                            <span className="text-amber-500 dark:text-amber-400 font-bold shrink-0 mt-0.5">•</span>
                            <span>{detail}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Indian Context Highlight */}
                    <div className="apple-glass border border-orange-500/30 p-4 rounded-2xl flex items-start space-x-3">
                      <Info className="h-5 w-5 text-orange-500 dark:text-orange-400 shrink-0 mt-0.5" />
                      <div>
                        <h5 className="text-xs font-black text-orange-500 dark:text-orange-300 uppercase tracking-widest">India Specific Context (Age 17):</h5>
                        <p className="text-xs opacity-90 mt-1 leading-relaxed">{step.indianContext}</p>
                      </div>
                    </div>

                    {/* Pro Tips */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-black uppercase tracking-widest text-emerald-500 dark:text-emerald-400">Pro Student Tips:</h4>
                      <div className="grid grid-cols-1 gap-2">
                        {step.proTips.map((tip, idx) => (
                          <div key={idx} className="apple-glass border border-emerald-500/30 p-3.5 rounded-2xl text-xs text-emerald-600 dark:text-emerald-300 flex items-start space-x-2">
                            <Sparkles className="h-4 w-4 text-emerald-500 dark:text-emerald-400 shrink-0 mt-0.5" />
                            <span>{tip}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Action Checklist */}
                    <div className="space-y-3 apple-glass p-5 rounded-2xl border border-black/10 dark:border-white/10">
                      <h4 className="text-xs font-black uppercase tracking-widest text-amber-500 dark:text-amber-400">Action Checklist (Click to mark done):</h4>
                      <div className="space-y-2">
                        {step.actionItems.map((item, idx) => {
                          const isChecked = !!completedItems[item.text];
                          return (
                            <div
                              key={idx}
                              onClick={() => toggleItem(item.text)}
                              className={`p-3.5 rounded-2xl border cursor-pointer text-xs font-bold transition-all flex items-center space-x-3 ${
                                isChecked
                                  ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-600 dark:text-emerald-300"
                                  : "apple-glass border-black/10 dark:border-white/10 opacity-80 hover:opacity-100"
                              }`}
                            >
                              {isChecked ? (
                                <CheckCircle className="h-5 w-5 text-emerald-500 dark:text-emerald-400 shrink-0" />
                              ) : (
                                <Circle className="h-5 w-5 opacity-40 shrink-0" />
                              )}
                              <span className={isChecked ? "line-through opacity-80" : ""}>{item.text}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </div>
  );
};
