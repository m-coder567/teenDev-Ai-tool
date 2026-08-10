import React from "react";
import { FileText, Printer, Download, CheckCircle2, Circle, Flame, Sparkles, TrendingUp, Clock, ShieldCheck, X, Share2, Award } from "lucide-react";
import { Currency } from "../types";

interface FocusTask {
  id: string;
  text: string;
  completed: boolean;
}

interface DailyReportPDFModalProps {
  isOpen: boolean;
  onClose: () => void;
  mainGoal: string;
  dateStr: string;
  tasks: FocusTask[];
  streakCount: number;
  currency: Currency;
}

export const DailyReportPDFModal: React.FC<DailyReportPDFModalProps> = ({
  isOpen,
  onClose,
  mainGoal,
  dateStr,
  tasks,
  streakCount,
  currency,
}) => {
  if (!isOpen) return null;

  const completedTasks = tasks.filter((t) => t.completed);
  const totalTasks = tasks.length;
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks.length / totalTasks) * 100) : 0;

  // Estimated stats based on tasks completed
  const estimatedHours = Math.round((completedTasks.length * 0.8 + 0.5) * 10) / 10;
  const estimatedValINR = completedTasks.length * 3500;
  const estimatedValUSD = completedTasks.length * 45;

  const handlePrint = () => {
    window.print();
  };

  const handleCopySummary = () => {
    const summaryText = `📋 *TeenDev Daily Work Report - ${dateStr}*\n\n🎯 *Primary Goal:* ${mainGoal}\n🔥 *Streak:* ${streakCount} Days\n✅ *Tasks Completed:* ${completedTasks.length}/${totalTasks} (${progressPercent}%)\n\n*Action Items:* \n${tasks
      .map((t) => `${t.completed ? "✅" : "⭕"} ${t.text}`)
      .join("\n")}\n\n⏱️ *Est. Hours Logged:* ${estimatedHours} hrs\n💰 *Value Unlocked:* ${
      currency === "INR" ? `₹${estimatedValINR.toLocaleString("en-IN")}` : `$${estimatedValUSD}`
    }\n\nGenerated via TeenDev AI Business OS`;

    navigator.clipboard.writeText(summaryText);
    alert("Summary text copied to clipboard! Perfect for WhatsApp or mentor updates.");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-md overflow-y-auto">
      {/* Print Styles Injection */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-pdf-document, #printable-pdf-document * {
            visibility: visible;
          }
          #printable-pdf-document {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            margin: 0;
            padding: 20px;
            background: #ffffff !important;
            color: #000000 !important;
            box-shadow: none !important;
            border: none !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      {/* Main Modal Card */}
      <div className="relative w-full max-w-3xl bg-zinc-900 dark:bg-zinc-950 text-white rounded-3xl border border-white/20 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Modal Top Control Bar (No Print) */}
        <div className="no-print p-4 sm:p-5 border-b border-white/10 bg-zinc-900/90 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white">Daily Goal & Progress PDF Preview</h3>
              <p className="text-[11px] text-zinc-400">Ready to print, download as PDF, or share with mentors</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopySummary}
              className="px-3 py-1.5 rounded-xl apple-glass border border-white/15 text-xs font-bold hover:bg-white/10 transition-all flex items-center space-x-1.5 text-zinc-300 cursor-pointer"
              title="Copy text summary for WhatsApp"
            >
              <Share2 className="h-3.5 w-3.5 text-amber-400" />
              <span className="hidden sm:inline">Copy Text</span>
            </button>
            <button
              onClick={handlePrint}
              className="px-4 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs shadow-lg shadow-amber-500/20 transition-all flex items-center space-x-1.5 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save as PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-zinc-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Printable Document View */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-6 bg-zinc-900 text-white" id="printable-pdf-document">
          {/* PDF Official Header */}
          <div className="border-b border-zinc-700 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <div className="flex items-center space-x-2">
                <span className="px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-widest bg-amber-500 text-black">
                  TeenDev Business OS
                </span>
                <span className="text-xs text-zinc-400">Official Daily Activity Log</span>
              </div>
              <h1 className="text-2xl font-black tracking-tight text-white mt-1">
                Freelance Work & Daily Goal Report
              </h1>
              <p className="text-xs text-zinc-400 mt-0.5">Generated for 17-Year-Old Student Web Developer • India</p>
            </div>

            <div className="text-left sm:text-right border-l sm:border-l-0 sm:border-r border-zinc-700 pl-3 sm:pl-0 sm:pr-4">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">Report Date</span>
              <span className="text-sm font-black text-amber-400">{dateStr}</span>
              <div className="flex items-center space-x-1 mt-1 text-xs text-emerald-400 font-bold">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Verified Activity</span>
              </div>
            </div>
          </div>

          {/* Performance Overview Banner */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="bg-zinc-800/80 p-4 rounded-2xl border border-zinc-700 space-y-1">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">Goal Completion</span>
              <div className="text-2xl font-black text-amber-400">{progressPercent}%</div>
              <div className="w-full bg-zinc-700 h-1.5 rounded-full overflow-hidden mt-2">
                <div className="bg-amber-400 h-full transition-all" style={{ width: `${progressPercent}%` }} />
              </div>
            </div>

            <div className="bg-zinc-800/80 p-4 rounded-2xl border border-zinc-700 space-y-1">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">Tasks Done</span>
              <div className="text-2xl font-black text-emerald-400">
                {completedTasks.length} <span className="text-xs font-normal text-zinc-400">/ {totalTasks}</span>
              </div>
              <span className="text-[11px] text-zinc-400 block mt-1">Micro Actions</span>
            </div>

            <div className="bg-zinc-800/80 p-4 rounded-2xl border border-zinc-700 space-y-1">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">Work Hours Spent</span>
              <div className="text-2xl font-black text-indigo-400">~{estimatedHours} hrs</div>
              <span className="text-[11px] text-zinc-400 block mt-1">Productive Focus</span>
            </div>

            <div className="bg-zinc-800/80 p-4 rounded-2xl border border-zinc-700 space-y-1">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">Daily Value Created</span>
              <div className="text-2xl font-black text-emerald-400">
                {currency === "INR" ? `₹${estimatedValINR.toLocaleString("en-IN")}` : `$${estimatedValUSD}`}
              </div>
              <span className="text-[11px] text-zinc-400 block mt-1">Pipeline Growth</span>
            </div>
          </div>

          {/* Primary Objective Highlight */}
          <div className="bg-zinc-800 p-5 rounded-2xl border border-amber-500/40 space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400 flex items-center space-x-1.5">
              <Award className="h-3.5 w-3.5" />
              <span>Today's Primary Freelance Objective</span>
            </span>
            <h2 className="text-lg font-black text-white">{mainGoal}</h2>
            <p className="text-xs text-zinc-300 pt-1">
              {progressPercent === 100
                ? "🎉 Status: Goal Fully Achieved Today! Excellent momentum maintained."
                : progressPercent > 0
                ? `⚡ Status: In Progress (${progressPercent}% completed). Keep pushing!`
                : "⏳ Status: Pending Execution for Today."}
            </p>
          </div>

          {/* Action Items Detailed Breakdown */}
          <div className="space-y-3">
            <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400">
              Completed Action Item Log:
            </h3>
            <div className="space-y-2">
              {tasks.map((task, idx) => (
                <div
                  key={task.id}
                  className={`p-3.5 rounded-xl border flex items-center justify-between text-xs font-semibold ${
                    task.completed
                      ? "bg-emerald-950/40 border-emerald-500/40 text-emerald-200"
                      : "bg-zinc-800/60 border-zinc-700 text-zinc-300"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-[10px] font-mono text-zinc-500">#{idx + 1}</span>
                    {task.completed ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    ) : (
                      <Circle className="h-4 w-4 text-zinc-500 shrink-0" />
                    )}
                    <span className={task.completed ? "line-through opacity-80" : ""}>{task.text}</span>
                  </div>
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700">
                    {task.completed ? "Done" : "Pending"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* AI Mentor Coaching Note */}
          <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200 space-y-2">
            <div className="flex items-center space-x-2 text-xs font-black uppercase tracking-wider text-amber-400">
              <Sparkles className="h-4 w-4" />
              <span>AI Freelance Mentor Daily Feedback:</span>
            </div>
            <p className="text-xs leading-relaxed text-zinc-300">
              {completedTasks.length >= 3
                ? "Outstanding discipline! Consistently executing 3+ client outreach and development tasks every day places you in the top 5% of student developers in India. Keep sending 1-minute video pitch demos on WhatsApp to build trust."
                : completedTasks.length > 0
                ? "Good progress today! You've taken concrete steps toward closing client deals. Remember to follow up with leads every 48 hours to maintain high conversion rates."
                : "Set aside 30 minutes tonight to check off your first action item. Consistency builds your monthly retainer income!"}
            </p>
          </div>

          {/* PDF Footer Stamp */}
          <div className="border-t border-zinc-800 pt-4 flex flex-col sm:flex-row items-center justify-between text-[11px] text-zinc-500 gap-2">
            <div>
              <span>TeenDev AI Studio OS • Freelance Daily Goal Tracker PDF</span>
            </div>
            <div className="flex items-center space-x-2">
              <Flame className="h-3.5 w-3.5 text-orange-400" />
              <span>Streak Active: {streakCount} Days</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
