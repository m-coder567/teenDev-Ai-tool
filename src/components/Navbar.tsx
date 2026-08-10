import React from "react";
import { Currency } from "../types";
import { Sparkles, Calculator, Cpu, Route, FileText, Briefcase, ShieldCheck, IndianRupee, DollarSign, Sun, Moon, Newspaper, Mail, MessageSquare } from "lucide-react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  theme: "dark" | "light";
  setTheme: (theme: "dark" | "light") => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  currency,
  setCurrency,
  theme,
  setTheme,
}) => {
  const navItems = [
    { id: "overview", label: "Overview", icon: Sparkles },
    { id: "news-courses", label: "AI News & Courses", icon: Newspaper },
    { id: "calculator", label: "Revenue Calculator", icon: Calculator },
    { id: "models", label: "AI Models Matrix", icon: Cpu },
    { id: "roadmap", label: "0-to-1 Roadmap", icon: Route },
    { id: "pitch", label: "AI Pitch Generator", icon: FileText },
    { id: "templates", label: "Outreach Templates", icon: Mail },
    { id: "services", label: "Services to Sell", icon: Briefcase },
    { id: "legal", label: "Minor Bank & Legal", icon: ShieldCheck },
    { id: "feedback", label: "User Feedback", icon: MessageSquare },
  ];

  return (
    <header className="sticky top-0 z-40 apple-glass border-b text-current select-none transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Apple Badge */}
          <div
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => setActiveTab("overview")}
          >
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-amber-400 via-orange-500 to-amber-600 p-0.5 shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform duration-300">
              <div className="h-full w-full bg-black rounded-[10px] flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-amber-300" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-sm sm:text-base tracking-tight apple-amber-gradient-text">
                  TeenDev AI Blueprint
                </span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-500 border border-emerald-500/30">
                  India 🇮🇳 • Age 17+
                </span>
              </div>
              <p className="text-[10px] opacity-70 hidden sm:block font-medium">
                Apple-Style Student Freelancer AI Business OS
              </p>
            </div>
          </div>

          {/* Controls: Currency Toggle, Theme Toggle & Pitch CTA */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Currency Selector */}
            <div className="bg-zinc-900/80 dark:bg-zinc-900/90 border border-zinc-700/30 p-1 rounded-full flex items-center space-x-1">
              <button
                onClick={() => setCurrency("INR")}
                className={`flex items-center space-x-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
                  currency === "INR"
                    ? "bg-amber-500 text-black shadow-md shadow-amber-500/20"
                    : "opacity-70 hover:opacity-100"
                }`}
              >
                <IndianRupee className="h-3 w-3" />
                <span>INR (₹)</span>
              </button>
              <button
                onClick={() => setCurrency("USD")}
                className={`flex items-center space-x-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
                  currency === "USD"
                    ? "bg-amber-500 text-black shadow-md shadow-amber-500/20"
                    : "opacity-70 hover:opacity-100"
                }`}
              >
                <DollarSign className="h-3 w-3" />
                <span>USD ($)</span>
              </button>
            </div>

            {/* Apple Light/Dark Theme Switcher */}
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-full apple-glass border hover:scale-105 active:scale-95 transition-all text-amber-400"
              title={`Switch to ${theme === "dark" ? "Light Mode" : "Dark Mode"}`}
            >
              {theme === "dark" ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4 text-indigo-600" />}
            </button>

            <button
              onClick={() => setActiveTab("pitch")}
              className="hidden md:flex items-center space-x-1.5 px-4 py-1.5 rounded-full bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold transition-all shadow-lg shadow-amber-500/20 hover:scale-105"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Pitch Builder</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs (Apple Glass Pill Bar) */}
        <div className="flex space-x-1 overflow-x-auto pb-2.5 scrollbar-none border-t border-black/5 dark:border-white/5 pt-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? "bg-amber-500 text-black shadow-md"
                    : "opacity-70 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10"
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isActive ? "text-black" : "opacity-80"}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
