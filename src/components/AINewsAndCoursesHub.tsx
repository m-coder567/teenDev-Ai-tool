import React, { useState } from "react";
import { Currency } from "../types";
import { AINewsData, AINewsItem, YoutubeAICourse } from "../data/newsAndCoursesData";
import { ScrollReveal } from "./ScrollReveal";
import {
  Newspaper,
  Tv,
  Globe,
  TrendingUp,
  DollarSign,
  IndianRupee,
  Sparkles,
  ExternalLink,
  BookOpen,
  Check,
  Copy,
  Clock,
  PlayCircle,
  Filter,
  Search,
  Zap,
  ShieldCheck,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Video,
} from "lucide-react";

interface AINewsAndCoursesHubProps {
  currency: Currency;
  setActiveTab: (tab: string) => void;
}

export const AINewsAndCoursesHub: React.FC<AINewsAndCoursesHubProps> = ({
  currency,
  setActiveTab,
}) => {
  const [subTab, setSubTab] = useState<"news" | "courses">("news");

  // News Filtering State
  const [selectedNewsCategory, setSelectedNewsCategory] = useState<string>("All");
  const [newsSearchQuery, setNewsSearchQuery] = useState<string>("");
  const [expandedNewsId, setExpandedNewsId] = useState<string | null>("news-1");

  // Courses Filtering State
  const [selectedLanguage, setSelectedLanguage] = useState<string>("All");
  const [selectedTopic, setSelectedTopic] = useState<string>("All");
  const [courseSearchQuery, setCourseSearchQuery] = useState<string>("");
  const [copiedCourseId, setCopiedCourseId] = useState<string | null>(null);

  // Exchange rate USD -> INR
  const exchangeRateUSDToINR = 86;

  // Filter News Logic
  const filteredNews = AINewsData.news.filter((item) => {
    const matchesCategory =
      selectedNewsCategory === "All" || item.category === selectedNewsCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(newsSearchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(newsSearchQuery.toLowerCase()) ||
      item.keyTakeaway.toLowerCase().includes(newsSearchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Filter Courses Logic
  const filteredCourses = AINewsData.courses.filter((course) => {
    const matchesLang =
      selectedLanguage === "All" || course.language === selectedLanguage;
    const matchesTopic =
      selectedTopic === "All" || course.topic === selectedTopic;
    const matchesSearch =
      course.title.toLowerCase().includes(courseSearchQuery.toLowerCase()) ||
      course.channelName.toLowerCase().includes(courseSearchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(courseSearchQuery.toLowerCase());
    return matchesLang && matchesTopic && matchesSearch;
  });

  const handleCopyNotes = (course: YoutubeAICourse) => {
    const notesText = `📚 AI Course Notes: ${course.title}
📺 Channel: ${course.channelName} (${course.language})
⏱️ Duration: ${course.duration} | Level: ${course.level}
🔗 YouTube Link: ${course.youtubeUrl}

Key Topics Covered:
${course.keyTopics.map((t) => `• ${t}`).join("\n")}

Target Audience: ${course.recommendedFor}`;

    navigator.clipboard.writeText(notesText);
    setCopiedCourseId(course.id);
    setTimeout(() => setCopiedCourseId(null), 2000);
  };

  return (
    <div className="space-y-8 select-none">
      {/* Top Banner & Main Sub-Tab Switcher */}
      <ScrollReveal delay={0}>
        <div className="apple-glass rounded-3xl p-6 sm:p-8 border border-black/10 dark:border-white/15 relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="flex items-center space-x-2 text-xs font-bold text-amber-500 dark:text-amber-400 uppercase tracking-widest mb-1.5">
                <Globe className="h-4 w-4" />
                <span>Global Market Intelligence & Learning Hub</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-current tracking-tight">
                2026 AI Market News & Multilingual Video Courses
              </h2>
              <p className="text-xs sm:text-sm opacity-75 mt-1 max-w-2xl leading-relaxed">
                Stay updated with US SMB market trends, token arbitrage margins, and learn full-stack AI development in your native language (Hindi, English, Hinglish, Tamil, Telugu, Bengali, Spanish).
              </p>
            </div>

            {/* Sub-Tab Navigation Pills */}
            <div className="apple-glass p-1.5 rounded-2xl border border-black/10 dark:border-white/10 flex items-center space-x-1 shrink-0 self-start lg:self-center shadow-lg">
              <button
                onClick={() => setSubTab("news")}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  subTab === "news"
                    ? "bg-amber-500 text-black shadow-md"
                    : "opacity-70 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10"
                }`}
              >
                <Newspaper className="h-4 w-4" />
                <span>AI Market News & Margins</span>
              </button>
              <button
                onClick={() => setSubTab("courses")}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  subTab === "courses"
                    ? "bg-amber-500 text-black shadow-md"
                    : "opacity-70 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10"
                }`}
              >
                <Tv className="h-4 w-4" />
                <span>YouTube Courses (Multilingual)</span>
              </button>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* ========================================================================= */}
      {/* SUB-TAB 1: AI MARKET NEWS & US PROFIT MARGINS */}
      {/* ========================================================================= */}
      {subTab === "news" && (
        <div className="space-y-8">
          {/* US Market Arbitrage Infographic Card */}
          <ScrollReveal delay={0.1}>
            <div className="apple-glass-card rounded-3xl p-6 sm:p-8 space-y-6 border border-emerald-500/30 bg-emerald-500/5 relative overflow-hidden">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-black/10 dark:border-white/10 pb-6">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500 dark:text-emerald-300 bg-emerald-500/20 px-3 py-0.5 rounded-full border border-emerald-500/30">
                      🇺🇸 US Market Arbitrage Opportunity
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-current tracking-tight mt-1">
                    Why Selling AI Agents to US Businesses Yields 95%+ Gross Margins
                  </h3>
                  <p className="text-xs sm:text-sm opacity-80 max-w-3xl leading-relaxed">
                    US small businesses pay $300 - $1,000/mo without hesitation because it replaces $40,000/yr human staff. Meanwhile, Gemini 3.6 Flash API costs only ~$5 - $15/mo per client.
                  </p>
                </div>

                <button
                  onClick={() => setActiveTab("pitch")}
                  className="px-5 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-extrabold shadow-lg shadow-emerald-500/20 transition-all flex items-center space-x-2 shrink-0 cursor-pointer hover:scale-105"
                >
                  <Sparkles className="h-4 w-4 text-black" />
                  <span>Build Pitch for US Clients</span>
                </button>
              </div>

              {/* Profit Comparison Metric Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="apple-glass p-4 rounded-2xl border border-black/10 dark:border-white/10 space-y-1">
                  <span className="text-[10px] font-bold opacity-60 uppercase block">US Client Charge</span>
                  <p className="text-lg font-black text-amber-500 dark:text-amber-400">
                    {currency === "INR" ? "₹43,000 / mo" : "$500 / mo"}
                  </p>
                  <span className="text-[10px] opacity-70 block">Typical SMB Retainer Fee</span>
                </div>

                <div className="apple-glass p-4 rounded-2xl border border-black/10 dark:border-white/10 space-y-1">
                  <span className="text-[10px] font-bold opacity-60 uppercase block">Gemini 3.6 API Overhead</span>
                  <p className="text-lg font-black text-rose-500">
                    {currency === "INR" ? "₹860 / mo" : "$10 / mo"}
                  </p>
                  <span className="text-[10px] opacity-70 block">For ~20,000 Client Messages</span>
                </div>

                <div className="apple-glass p-4 rounded-2xl border border-black/10 dark:border-white/10 space-y-1">
                  <span className="text-[10px] font-bold opacity-60 uppercase block">Net Developer Profit</span>
                  <p className="text-lg font-black text-emerald-500 dark:text-emerald-400">
                    {currency === "INR" ? "₹42,140 / mo" : "$490 / mo"}
                  </p>
                  <span className="text-[10px] opacity-70 block">Per Single Active Client</span>
                </div>

                <div className="apple-glass p-4 rounded-2xl border border-black/10 dark:border-white/10 space-y-1">
                  <span className="text-[10px] font-bold opacity-60 uppercase block">Net Margin Percentage</span>
                  <p className="text-lg font-black text-indigo-500 dark:text-indigo-400">98.0% Net</p>
                  <span className="text-[10px] opacity-70 block">Virtually Zero Infrastructure Cost</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Filter Bar & Search for News */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 apple-glass p-4 rounded-3xl border border-black/10 dark:border-white/10">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-2.5 h-4 w-4 opacity-50" />
              <input
                type="text"
                value={newsSearchQuery}
                onChange={(e) => setNewsSearchQuery(e.target.value)}
                placeholder="Search AI news, US market trends, arbitrage..."
                className="w-full pl-10 pr-4 py-2 bg-black/5 dark:bg-black/30 border border-black/10 dark:border-white/10 rounded-2xl text-xs text-current placeholder:opacity-50 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
              <Filter className="h-4 w-4 opacity-50 shrink-0" />
              {["All", "US Market Trends", "Arbitrage & Margins", "Student Freelancing", "Tech Breakthrough"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedNewsCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    selectedNewsCategory === cat
                      ? "bg-amber-500 text-black shadow-md"
                      : "apple-glass text-current opacity-70 hover:opacity-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* News Feed List */}
          <div className="space-y-4">
            {filteredNews.map((item) => {
              const isExpanded = expandedNewsId === item.id;
              return (
                <ScrollReveal key={item.id} delay={0.1}>
                  <div
                    className={`apple-glass-card rounded-3xl p-6 space-y-4 border transition-all ${
                      isExpanded
                        ? "border-amber-500/40 shadow-xl"
                        : "border-black/10 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20"
                    }`}
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between gap-4 cursor-pointer" onClick={() => setExpandedNewsId(isExpanded ? null : item.id)}>
                      <div className="space-y-1.5">
                        <div className="flex items-center space-x-2 text-xs font-bold">
                          <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-500 dark:text-amber-400 border border-amber-500/30 text-[10px] uppercase font-black tracking-wider">
                            {item.category}
                          </span>
                          <span className="text-[10px] opacity-60">• {item.date}</span>
                          <span className="text-[10px] opacity-60">• {item.readTime}</span>
                          <span className="text-[10px] font-extrabold text-emerald-500">{item.tag}</span>
                        </div>
                        <h3 className="text-lg sm:text-xl font-black text-current tracking-tight hover:text-amber-500 transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-xs opacity-70">Source: {item.source}</p>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedNewsId(isExpanded ? null : item.id);
                        }}
                        className="p-2 rounded-full apple-glass border border-black/10 dark:border-white/10 shrink-0 text-current opacity-70 hover:opacity-100"
                      >
                        {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                      </button>
                    </div>

                    {/* Short Summary */}
                    <p className="text-xs sm:text-sm opacity-85 leading-relaxed">
                      {item.summary}
                    </p>

                    {/* Expanded Insights & Takeaways */}
                    {isExpanded && (
                      <div className="pt-4 border-t border-black/10 dark:border-white/10 space-y-4 text-xs">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="apple-glass p-4 rounded-2xl border border-amber-500/20 space-y-1">
                            <span className="text-[10px] font-black uppercase text-amber-500 tracking-wider block">
                              Key Student Takeaway:
                            </span>
                            <p className="font-medium opacity-90 leading-relaxed">{item.keyTakeaway}</p>
                          </div>

                          <div className="apple-glass p-4 rounded-2xl border border-emerald-500/20 space-y-1">
                            <span className="text-[10px] font-black uppercase text-emerald-500 tracking-wider block">
                              US Revenue & Margin Impact:
                            </span>
                            <p className="font-bold text-emerald-500 dark:text-emerald-400 leading-relaxed">
                              {item.usMarketMarginImpact}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-end space-x-3 pt-2">
                          <button
                            onClick={() => setActiveTab("pitch")}
                            className="px-4 py-2 rounded-full bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs shadow-md transition-all flex items-center space-x-1.5 cursor-pointer"
                          >
                            <span>Action This News → Pitch Client</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SUB-TAB 2: MULTILINGUAL YOUTUBE AI COURSES */}
      {/* ========================================================================= */}
      {subTab === "courses" && (
        <div className="space-y-8">
          {/* Header & Filter Controls */}
          <div className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 apple-glass p-5 rounded-3xl border border-black/10 dark:border-white/10">
              {/* Search Bar */}
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-2.5 h-4 w-4 opacity-50" />
                <input
                  type="text"
                  value={courseSearchQuery}
                  onChange={(e) => setCourseSearchQuery(e.target.value)}
                  placeholder="Search courses by title, channel, topic (e.g. Gemini, React, Pitch)..."
                  className="w-full pl-10 pr-4 py-2 bg-black/5 dark:bg-black/30 border border-black/10 dark:border-white/10 rounded-2xl text-xs text-current placeholder:opacity-50 focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* Language Selector Pills */}
              <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
                <Globe className="h-4 w-4 opacity-50 shrink-0 mr-1" />
                {[
                  { name: "All", flag: "🌐" },
                  { name: "Hindi", flag: "🇮🇳" },
                  { name: "English", flag: "🌐" },
                  { name: "Hinglish", flag: "🇮🇳" },
                  { name: "Tamil", flag: "🇮🇳" },
                  { name: "Telugu", flag: "🇮🇳" },
                  { name: "Bengali", flag: "🇮🇳" },
                  { name: "Spanish", flag: "🇪🇸" },
                ].map((lang) => (
                  <button
                    key={lang.name}
                    onClick={() => setSelectedLanguage(lang.name)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center space-x-1 ${
                      selectedLanguage === lang.name
                        ? "bg-amber-500 text-black shadow-md"
                        : "apple-glass text-current opacity-70 hover:opacity-100"
                    }`}
                  >
                    <span>{lang.flag}</span>
                    <span>{lang.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Topic Selector Bar */}
            <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none px-1">
              <span className="text-[10px] font-black uppercase opacity-60 shrink-0">Topics:</span>
              {[
                "All",
                "AI Web Apps",
                "Gemini API SDK",
                "Full-Stack Express/Vite",
                "Client Pitching",
                "Cloud Run Deploy",
              ].map((top) => (
                <button
                  key={top}
                  onClick={() => setSelectedTopic(top)}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                    selectedTopic === top
                      ? "bg-black/80 dark:bg-white text-white dark:text-black shadow-sm"
                      : "apple-glass text-current opacity-60 hover:opacity-100"
                  }`}
                >
                  {top}
                </button>
              ))}
            </div>
          </div>

          {/* Courses Video Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <ScrollReveal key={course.id} delay={0.1}>
                <div className="apple-glass-card rounded-3xl p-5 space-y-4 border border-black/10 dark:border-white/10 hover:border-amber-500/40 transition-all flex flex-col justify-between h-full group">
                  <div className="space-y-3">
                    {/* Video Thumbnail Placeholder Card */}
                    <div className="relative aspect-video rounded-2xl overflow-hidden bg-black/90 border border-black/20 flex items-center justify-center group-hover:border-amber-500/50 transition-all">
                      <img
                        src={`https://img.youtube.com/vi/${course.youtubeVideoId}/hqdefault.jpg`}
                        alt={course.title}
                        className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          // Fallback if image fails
                          (e.target as HTMLImageElement).src =
                            "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-center justify-center">
                        <a
                          href={course.youtubeUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="w-12 h-12 rounded-full bg-amber-500/90 text-black flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform cursor-pointer"
                        >
                          <PlayCircle className="h-7 w-7 fill-black text-amber-500 ml-0.5" />
                        </a>
                      </div>

                      {/* Top Badges */}
                      <div className="absolute top-2 left-2 flex items-center space-x-1">
                        <span className="px-2.5 py-0.5 rounded-md text-[10px] font-black bg-black/80 text-white backdrop-blur-md border border-white/10 flex items-center space-x-1">
                          <span>{course.languageFlag}</span>
                          <span>{course.language}</span>
                        </span>
                      </div>

                      <div className="absolute bottom-2 right-2">
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-black/90 text-amber-400 border border-black/40">
                          {course.duration}
                        </span>
                      </div>
                    </div>

                    {/* Course Header Info */}
                    <div>
                      <div className="flex items-center justify-between text-[10px] font-bold opacity-70 mb-1">
                        <span>{course.channelName}</span>
                        <span className="text-amber-500 dark:text-amber-400 font-extrabold">{course.level} Level</span>
                      </div>
                      <h3 className="text-base font-black text-current tracking-tight line-clamp-2 leading-snug group-hover:text-amber-500 transition-colors">
                        {course.title}
                      </h3>
                      <p className="text-xs opacity-75 mt-1.5 line-clamp-2 leading-relaxed">
                        {course.description}
                      </p>
                    </div>

                    {/* Key Topics Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {course.keyTopics.map((topic, i) => (
                        <span
                          key={i}
                          className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/10 opacity-80 border border-black/5 dark:border-white/5"
                        >
                          #{topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions Footer */}
                  <div className="pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between gap-2">
                    <button
                      onClick={() => handleCopyNotes(course)}
                      className="text-[11px] font-bold opacity-75 hover:opacity-100 flex items-center space-x-1 cursor-pointer"
                    >
                      {copiedCourseId === course.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                          <span className="text-emerald-500">Notes Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Notes</span>
                        </>
                      )}
                    </button>

                    <a
                      href={course.youtubeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3.5 py-1.5 rounded-full bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs shadow-md transition-all flex items-center space-x-1 cursor-pointer hover:scale-105"
                    >
                      <Video className="h-3.5 w-3.5" />
                      <span>Watch Tutorial</span>
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Quick Learning Roadmap Footer Card */}
          <ScrollReveal delay={0.25}>
            <div className="apple-glass-card rounded-3xl p-6 sm:p-8 space-y-5 border border-black/10 dark:border-white/15">
              <div className="flex items-center space-x-2 text-xs font-black text-amber-500 dark:text-amber-400 uppercase tracking-widest">
                <BookOpen className="h-4 w-4" />
                <span>Student AI Learning Path</span>
              </div>
              <h3 className="text-xl font-black text-current tracking-tight">
                Recommended 4-Step Self-Study Routine for High School/College Students
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2">
                <div className="apple-glass p-4 rounded-2xl border border-black/10 dark:border-white/10 space-y-2">
                  <div className="w-7 h-7 rounded-xl bg-amber-500/20 text-amber-500 font-black flex items-center justify-center text-xs">
                    1
                  </div>
                  <h4 className="font-bold text-xs text-current">Watch Gemini SDK Intro</h4>
                  <p className="text-[11px] opacity-70 leading-relaxed">
                    Watch the 2-hour video in your native language to master sending prompts to Gemini 3.6 Flash.
                  </p>
                </div>

                <div className="apple-glass p-4 rounded-2xl border border-black/10 dark:border-white/10 space-y-2">
                  <div className="w-7 h-7 rounded-xl bg-indigo-500/20 text-indigo-500 font-black flex items-center justify-center text-xs">
                    2
                  </div>
                  <h4 className="font-bold text-xs text-current">Build 1 Demo Widget</h4>
                  <p className="text-[11px] opacity-70 leading-relaxed">
                    Create a demo AI Gym Assistant or School Q&A Widget on Vite + React in under 2 hours.
                  </p>
                </div>

                <div className="apple-glass p-4 rounded-2xl border border-black/10 dark:border-white/10 space-y-2">
                  <div className="w-7 h-7 rounded-xl bg-emerald-500/20 text-emerald-500 font-black flex items-center justify-center text-xs">
                    3
                  </div>
                  <h4 className="font-bold text-xs text-current">Use Pitch Generator</h4>
                  <p className="text-[11px] opacity-70 leading-relaxed">
                    Generate a tailored email/WhatsApp pitch from our Pitch tab & send to 5 local SMBs.
                  </p>
                </div>

                <div className="apple-glass p-4 rounded-2xl border border-black/10 dark:border-white/10 space-y-2">
                  <div className="w-7 h-7 rounded-xl bg-purple-500/20 text-purple-500 font-black flex items-center justify-center text-xs">
                    4
                  </div>
                  <h4 className="font-bold text-xs text-current">Collect Retainer ($300+)</h4>
                  <p className="text-[11px] opacity-70 leading-relaxed">
                    Deploy on Cloud Run and collect monthly retainer via PayPal/UPI directly to your account.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      )}
    </div>
  );
};
