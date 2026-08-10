import React, { useState, useEffect } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { Target, CheckCircle2, Circle, Plus, Trash2, Sparkles, RefreshCw, Flame, ChevronRight, FileText, Printer } from "lucide-react";
import { Currency } from "../types";
import { DailyReportPDFModal } from "./DailyReportPDFModal";

interface FocusTask {
  id: string;
  text: string;
  completed: boolean;
}

interface FocusState {
  mainGoal: string;
  dateStr: string;
  tasks: FocusTask[];
  streakCount: number;
}

interface DailyFocusTrackerProps {
  currency?: Currency;
}

const PRESET_GOALS = [
  {
    goal: "Pitch 3 Local Coaching Centers on Gemini Lead Bot",
    tasks: ["Extract 3 contacts on Google Maps", "Customize WhatsApp Pitch Template", "Send 1-min screen recording demo"],
  },
  {
    goal: "Build & Deploy 1 Demo AI Web App on Cloud Run",
    tasks: ["Clone React+Vite template", "Hook up Gemini 3.6 Flash API key", "Deploy live URL to share with client"],
  },
  {
    goal: "Follow Up & Close First Retainer Client",
    tasks: ["Send follow-up voice note on WhatsApp", "Send pricing proposal PDF", "Share UPI ID for 50% upfront deposit"],
  },
];

export const DailyFocusTracker: React.FC<DailyFocusTrackerProps> = ({ currency = "INR" }) => {
  const getTodayDateStr = () => {
    const d = new Date();
    return d.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const [focusState, setFocusState] = useState<FocusState>(() => {
    const saved = localStorage.getItem("teendev_daily_focus");
    const today = getTodayDateStr();
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.dateStr === today) {
          return parsed;
        }
        // If it's a new day, increment streak if yesterday had completed tasks
        const wasYesterdayComplete = parsed.tasks && parsed.tasks.length > 0 && parsed.tasks.every((t: FocusTask) => t.completed);
        return {
          mainGoal: "Pitch 3 Local Coaching Centers on Gemini Lead Bot",
          dateStr: today,
          tasks: PRESET_GOALS[0].tasks.map((text, i) => ({ id: String(i), text, completed: false })),
          streakCount: wasYesterdayComplete ? (parsed.streakCount || 0) + 1 : parsed.streakCount || 1,
        };
      } catch (e) {
        console.error("Failed to parse focus state", e);
      }
    }
    return {
      mainGoal: "Pitch 3 Local Coaching Centers on Gemini Lead Bot",
      dateStr: today,
      tasks: PRESET_GOALS[0].tasks.map((text, i) => ({ id: String(i), text, completed: false })),
      streakCount: 3,
    };
  });

  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [goalInput, setGoalInput] = useState(focusState.mainGoal);
  const [newTaskInput, setNewTaskInput] = useState("");
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("teendev_daily_focus", JSON.stringify(focusState));
  }, [focusState]);

  const toggleTask = (id: string) => {
    setFocusState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    }));
  };

  const addTask = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!newTaskInput.trim()) return;
    const newTask: FocusTask = {
      id: Date.now().toString(),
      text: newTaskInput.trim(),
      completed: false,
    };
    setFocusState((prev) => ({
      ...prev,
      tasks: [...prev.tasks, newTask],
    }));
    setNewTaskInput("");
  };

  const deleteTask = (id: string) => {
    setFocusState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== id),
    }));
  };

  const handleSaveGoal = () => {
    if (!goalInput.trim()) return;
    setFocusState((prev) => ({
      ...prev,
      mainGoal: goalInput.trim(),
    }));
    setIsEditingGoal(false);
  };

  const applyPreset = (preset: typeof PRESET_GOALS[0]) => {
    setFocusState((prev) => ({
      ...prev,
      mainGoal: preset.goal,
      tasks: preset.tasks.map((text, i) => ({ id: `${Date.now()}-${i}`, text, completed: false })),
    }));
    setGoalInput(preset.goal);
    setIsEditingGoal(false);
  };

  const completedCount = focusState.tasks.filter((t) => t.completed).length;
  const totalCount = focusState.tasks.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <ScrollReveal delay={0.05}>
      <div className="apple-glass rounded-3xl p-6 relative overflow-hidden border border-black/10 dark:border-white/15 space-y-5 shadow-lg">
        {/* Ambient Glow */}
        <div className="absolute -left-10 -top-10 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Top Bar: Title & Streak Badge */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-2.5">
            <div className="p-2.5 bg-amber-500/20 text-amber-500 dark:text-amber-300 rounded-xl border border-amber-500/30 shrink-0">
              <Target className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-500 dark:text-amber-400">
                  Daily Focus Tracker
                </span>
                <span className="opacity-40">•</span>
                <span className="text-[10px] opacity-70 font-medium">{focusState.dateStr}</span>
              </div>
              <h3 className="text-base font-black text-current tracking-tight">Today's Freelance Target</h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="apple-glass px-3 py-1.5 rounded-full border border-orange-500/30 text-orange-500 dark:text-orange-400 flex items-center space-x-1.5 text-xs font-bold">
              <Flame className="h-4 w-4 fill-orange-500/20" />
              <span>{focusState.streakCount} Day Streak</span>
            </div>
            <div className="apple-glass px-3 py-1.5 rounded-full border border-black/10 dark:border-white/10 text-xs font-bold opacity-80">
              {completedCount}/{totalCount} Completed ({progressPercent}%)
            </div>
            <button
              onClick={() => setIsPdfModalOpen(true)}
              className="px-3.5 py-1.5 rounded-full bg-amber-500 hover:bg-amber-400 text-black font-black text-xs shadow-md shadow-amber-500/20 transition-all flex items-center space-x-1.5 cursor-pointer hover:scale-105"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>View PDF Report</span>
            </button>
          </div>
        </div>

        {/* Main Focus Goal Header */}
        <div className="apple-glass p-4 rounded-2xl border border-amber-500/20 space-y-2">
          {isEditingGoal ? (
            <div className="space-y-2">
              <label className="text-[10px] font-extrabold uppercase tracking-wider text-amber-500 dark:text-amber-400">
                Edit Today's Main Freelance Goal:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={goalInput}
                  onChange={(e) => setGoalInput(e.target.value)}
                  className="flex-1 bg-black/5 dark:bg-black/40 border border-black/15 dark:border-white/20 rounded-xl px-3 py-2 text-xs text-current font-semibold focus:outline-none focus:border-amber-500"
                  placeholder="e.g., Pitch 3 local clients on WhatsApp"
                />
                <button
                  onClick={handleSaveGoal}
                  className="px-4 py-2 bg-amber-500 text-black font-bold text-xs rounded-xl hover:bg-amber-400 transition-all cursor-pointer"
                >
                  Save
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-500 dark:text-amber-400 block">
                  Primary Objective:
                </span>
                <p className="text-sm font-black text-current mt-0.5">{focusState.mainGoal}</p>
              </div>
              <button
                onClick={() => {
                  setGoalInput(focusState.mainGoal);
                  setIsEditingGoal(true);
                }}
                className="text-[11px] font-bold text-amber-500 dark:text-amber-400 hover:underline shrink-0 cursor-pointer"
              >
                Change Goal
              </button>
            </div>
          )}

          {/* Quick Preset Selector Buttons */}
          <div className="pt-2 border-t border-black/5 dark:border-white/5">
            <span className="text-[10px] opacity-60 block mb-1.5 font-medium">Quick Student Presets:</span>
            <div className="flex flex-wrap gap-1.5">
              {PRESET_GOALS.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => applyPreset(preset)}
                  className="text-[10px] font-bold px-2.5 py-1 rounded-lg apple-glass border border-black/10 dark:border-white/10 opacity-70 hover:opacity-100 transition-all cursor-pointer flex items-center space-x-1"
                >
                  <Sparkles className="h-3 w-3 text-amber-500" />
                  <span className="truncate max-w-[180px] sm:max-w-none">{preset.goal.split(" ")[0]} {preset.goal.split(" ")[1]}...</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tasks Checklist */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold opacity-80 px-1">
            <span>Action Items for Today:</span>
            <span>{progressPercent === 100 ? "🎉 All Completed!" : `${totalCount - completedCount} remaining`}</span>
          </div>

          <div className="space-y-2">
            {focusState.tasks.map((task) => (
              <div
                key={task.id}
                className={`p-3 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                  task.completed
                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-300"
                    : "apple-glass border-black/10 dark:border-white/10 text-current hover:border-black/20 dark:hover:border-white/20"
                }`}
              >
                <div
                  onClick={() => toggleTask(task.id)}
                  className="flex items-center space-x-3 flex-1 cursor-pointer"
                >
                  {task.completed ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                  ) : (
                    <Circle className="h-4 w-4 opacity-40 shrink-0" />
                  )}
                  <span className={`text-xs font-medium ${task.completed ? "line-through opacity-70" : ""}`}>
                    {task.text}
                  </span>
                </div>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="opacity-30 hover:opacity-100 text-rose-500 p-1 rounded-lg transition-all cursor-pointer"
                  title="Remove task"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          {/* Add New Action Item Input */}
          <form onSubmit={addTask} className="flex gap-2 pt-1">
            <input
              type="text"
              value={newTaskInput}
              onChange={(e) => setNewTaskInput(e.target.value)}
              placeholder="Add another micro action item..."
              className="flex-1 bg-black/5 dark:bg-black/30 border border-black/10 dark:border-white/10 rounded-2xl px-3.5 py-2 text-xs text-current placeholder:opacity-50 focus:outline-none focus:border-amber-500"
            />
            <button
              type="submit"
              className="px-3.5 py-2 rounded-2xl bg-amber-500/20 border border-amber-500/40 text-amber-500 dark:text-amber-300 font-bold text-xs hover:bg-amber-500 hover:text-black transition-all flex items-center space-x-1 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add</span>
            </button>
          </form>
        </div>

        {/* Printable PDF Modal */}
        <DailyReportPDFModal
          isOpen={isPdfModalOpen}
          onClose={() => setIsPdfModalOpen(false)}
          mainGoal={focusState.mainGoal}
          dateStr={focusState.dateStr}
          tasks={focusState.tasks}
          streakCount={focusState.streakCount}
          currency={currency}
        />
      </div>
    </ScrollReveal>
  );
};
