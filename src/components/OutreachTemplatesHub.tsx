import React, { useState } from "react";
import { Currency } from "../types";
import { OUTREACH_TEMPLATES, OutreachTemplate } from "../data/emailTemplatesData";
import { ScrollReveal } from "./ScrollReveal";
import {
  Mail,
  Send,
  MessageSquare,
  Linkedin,
  FileText,
  Copy,
  Check,
  Search,
  Filter,
  Sparkles,
  ExternalLink,
  Download,
  Share2,
  Sliders,
  HelpCircle,
  Lightbulb,
  CheckCircle2,
  RefreshCw,
  BookOpen,
  ArrowRight,
  ShieldAlert,
  Edit3,
} from "lucide-react";

interface OutreachTemplatesHubProps {
  currency: Currency;
  setActiveTab: (tab: string) => void;
}

export const OutreachTemplatesHub: React.FC<OutreachTemplatesHubProps> = ({
  currency,
  setActiveTab,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedChannel, setSelectedChannel] = useState<string>("All Channels");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // State to hold user personalized values per template ID
  const [personalizationState, setPersonalizationState] = useState<{
    [templateId: string]: { [key: string]: string };
  }>({});

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeTemplateId, setActiveTemplateId] = useState<string>("template-us-smb-cold-email");

  // Subject line tester state
  const [customSubject, setCustomSubject] = useState<string>("Quick question about [Business Name]'s lead response time");

  // Get current state for a placeholder key or default
  const getPlaceholderValue = (template: OutreachTemplate, key: string, defaultVal: string) => {
    if (personalizationState[template.id] && personalizationState[template.id][key] !== undefined) {
      return personalizationState[template.id][key];
    }
    return defaultVal;
  };

  // Handle updating a placeholder value
  const handlePlaceholderChange = (templateId: string, key: string, value: string) => {
    setPersonalizationState((prev) => ({
      ...prev,
      [templateId]: {
        ...(prev[templateId] || {}),
        [key]: value,
      },
    }));
  };

  // Generate populated body text
  const getPersonalizedBody = (template: OutreachTemplate) => {
    let result = template.bodyTemplate;
    template.placeholders.forEach((p) => {
      const val = getPlaceholderValue(template, p.key, p.defaultValue);
      const regex = new RegExp(`\\[${p.key}\\]`, "g");
      result = result.replace(regex, val || `[${p.key}]`);
    });
    return result;
  };

  // Generate populated subject line (if applicable)
  const getPersonalizedSubject = (template: OutreachTemplate) => {
    if (!template.subject) return "";
    let result = template.subject;
    template.placeholders.forEach((p) => {
      const val = getPlaceholderValue(template, p.key, p.defaultValue);
      const regex = new RegExp(`\\[${p.key}\\]`, "g");
      result = result.replace(regex, val || `[${p.key}]`);
    });
    return result;
  };

  // Copy handler
  const handleCopy = (template: OutreachTemplate) => {
    const subject = getPersonalizedSubject(template);
    const body = getPersonalizedBody(template);
    const fullText = subject ? `Subject: ${subject}\n\n${body}` : body;

    navigator.clipboard.writeText(fullText);
    setCopiedId(template.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  // Download handler
  const handleDownloadTxt = (template: OutreachTemplate) => {
    const subject = getPersonalizedSubject(template);
    const body = getPersonalizedBody(template);
    const fullText = subject ? `Subject: ${subject}\n\n${body}` : body;

    const element = document.createElement("a");
    const file = new Blob([fullText], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `${template.id}-outreach.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // Filter templates
  const filteredTemplates = OUTREACH_TEMPLATES.filter((tmpl) => {
    const matchesCategory =
      selectedCategory === "All" || tmpl.category === selectedCategory;
    const matchesChannel =
      selectedChannel === "All Channels" || tmpl.channel === selectedChannel;
    const matchesSearch =
      tmpl.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tmpl.targetAudience.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tmpl.conversionStrategy.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesChannel && matchesSearch;
  });

  const activeTemplate =
    OUTREACH_TEMPLATES.find((t) => t.id === activeTemplateId) || OUTREACH_TEMPLATES[0];

  // Calculate subject line open rate prediction
  const evalSubjectLine = (subject: string) => {
    let score = 50;
    const hasPersonalization = subject.includes("[") || subject.includes("your") || subject.includes("question");
    const isShort = subject.length < 60;
    const hasSpamWords = /free|guaranteed|earn|money|100%|buy/i.test(subject);

    if (hasPersonalization) score += 25;
    if (isShort) score += 15;
    if (hasSpamWords) score -= 20;

    return {
      score: Math.min(98, Math.max(10, score)),
      isPersonalized: hasPersonalization,
      isShort,
      hasSpamWords,
    };
  };

  const subjectEval = evalSubjectLine(customSubject);

  return (
    <div className="space-y-8 select-none">
      {/* Header Banner */}
      <ScrollReveal delay={0}>
        <div className="apple-glass rounded-3xl p-6 sm:p-8 border border-black/10 dark:border-white/15 relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="flex items-center space-x-2 text-xs font-bold text-amber-500 dark:text-amber-400 uppercase tracking-widest mb-1.5">
                <Mail className="h-4 w-4" />
                <span>Client Outreach & Sales Templates Hub</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-current tracking-tight">
                High-Converting Cold Email & WhatsApp Scripts
              </h2>
              <p className="text-xs sm:text-sm opacity-75 mt-1 max-w-2xl leading-relaxed">
                Battle-tested pitch templates designed for Indian student developers reaching out to US small businesses, local gyms, coaching institutes, and e-commerce stores.
              </p>
            </div>

            <div className="flex items-center space-x-3 shrink-0">
              <div className="apple-glass px-4 py-2 rounded-2xl border border-emerald-500/30 text-emerald-500 dark:text-emerald-300 flex items-center space-x-2 text-xs font-bold">
                <Sparkles className="h-4 w-4 text-emerald-500" />
                <span>Live Personalizer & Instant Copy</span>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Main Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: Template Selector & Filters (4 Columns) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Search & Filter Bar */}
          <div className="apple-glass p-4 rounded-3xl border border-black/10 dark:border-white/10 space-y-3">
            <div className="relative">
              <Search className="absolute left-3.5 top-2.5 h-4 w-4 opacity-50" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search templates, niches, strategies..."
                className="w-full pl-10 pr-4 py-2 bg-black/5 dark:bg-black/30 border border-black/10 dark:border-white/10 rounded-2xl text-xs text-current placeholder:opacity-50 focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* Channel Filters */}
            <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
              <Filter className="h-3.5 w-3.5 opacity-50 shrink-0" />
              {["All Channels", "Cold Email", "WhatsApp Script", "LinkedIn DM", "Proposal & Contract"].map(
                (channel) => (
                  <button
                    key={channel}
                    onClick={() => setSelectedChannel(channel)}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                      selectedChannel === channel
                        ? "bg-amber-500 text-black shadow-sm"
                        : "apple-glass opacity-70 hover:opacity-100"
                    }`}
                  >
                    {channel}
                  </button>
                )
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                "All",
                "US SMBs & High-Ticket",
                "Local Indian Businesses",
                "Healthcare & Dental",
                "Real Estate",
                "E-Commerce & Shopify",
                "Follow-Ups & Deposit",
              ].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded-md text-[10px] font-bold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-black/80 dark:bg-white text-white dark:text-black shadow-sm"
                      : "apple-glass opacity-60 hover:opacity-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* List of Templates */}
          <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1 scrollbar-thin">
            {filteredTemplates.map((tmpl) => {
              const isSelected = tmpl.id === activeTemplate.id;
              return (
                <div
                  key={tmpl.id}
                  onClick={() => setActiveTemplateId(tmpl.id)}
                  className={`apple-glass-card rounded-2xl p-4 border transition-all cursor-pointer space-y-2 ${
                    isSelected
                      ? "border-amber-500/50 bg-amber-500/5 shadow-lg shadow-amber-500/5"
                      : "border-black/10 dark:border-white/10 hover:border-amber-500/30"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-500 border border-amber-500/30">
                      {tmpl.channel}
                    </span>
                    <span className="text-[10px] font-bold opacity-60">
                      {tmpl.category}
                    </span>
                  </div>

                  <h4 className="text-sm font-black text-current tracking-tight line-clamp-1">
                    {tmpl.title}
                  </h4>

                  <p className="text-[11px] opacity-70 line-clamp-2">
                    🎯 {tmpl.targetAudience}
                  </p>
                </div>
              );
            })}

            {filteredTemplates.length === 0 && (
              <div className="apple-glass p-8 rounded-2xl text-center space-y-2 text-xs opacity-60">
                <Search className="h-6 w-6 mx-auto" />
                <p>No outreach templates match your current search filters.</p>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Live Personalizer & Preview (7 Columns) */}
        <div className="lg:col-span-7 space-y-6">
          <ScrollReveal delay={0.1}>
            <div className="apple-glass-card rounded-3xl p-6 sm:p-7 border border-amber-500/30 space-y-6 shadow-xl">
              {/* Active Template Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/10 dark:border-white/10 pb-5">
                <div>
                  <div className="flex items-center space-x-2 text-xs font-bold text-amber-500 dark:text-amber-400 mb-1">
                    <Edit3 className="h-4 w-4" />
                    <span>Live Interactive Template Personalizer</span>
                  </div>
                  <h3 className="text-xl font-black text-current tracking-tight">
                    {activeTemplate.title}
                  </h3>
                  <p className="text-xs opacity-70 mt-1">
                    Fill in your client details below to automatically personalize the outreach text!
                  </p>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-2 shrink-0">
                  <button
                    onClick={() => handleDownloadTxt(activeTemplate)}
                    className="p-2.5 rounded-full apple-glass border border-black/10 dark:border-white/10 hover:border-amber-500/40 text-current transition-all cursor-pointer"
                    title="Download as Text File"
                  >
                    <Download className="h-4 w-4" />
                  </button>

                  <button
                    onClick={() => handleCopy(activeTemplate)}
                    className="px-4 py-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs shadow-lg shadow-amber-500/20 transition-all flex items-center space-x-1.5 cursor-pointer hover:scale-105"
                  >
                    {copiedId === activeTemplate.id ? (
                      <>
                        <Check className="h-4 w-4 text-black" />
                        <span>Copied to Clipboard!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copy Personalized Pitch</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* SECTION 1: Interactive Personalization Inputs */}
              <div className="space-y-3 apple-glass p-4 rounded-2xl border border-black/10 dark:border-white/10">
                <span className="text-[10px] font-black uppercase tracking-widest text-amber-500 block">
                  1. Customize Placeholders (Live Replacement):
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {activeTemplate.placeholders.map((p) => {
                    const currentVal = getPlaceholderValue(
                      activeTemplate,
                      p.key,
                      p.defaultValue
                    );
                    return (
                      <div key={p.key} className="space-y-1">
                        <label className="text-[10px] font-bold opacity-80 block">
                          [{p.label}]
                        </label>
                        <input
                          type="text"
                          value={currentVal}
                          onChange={(e) =>
                            handlePlaceholderChange(
                              activeTemplate.id,
                              p.key,
                              e.target.value
                            )
                          }
                          placeholder={p.defaultValue}
                          className="w-full px-3 py-1.5 bg-black/5 dark:bg-black/40 border border-black/10 dark:border-white/15 rounded-xl text-xs text-current font-medium focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* SECTION 2: Live Generated Output Preview */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-[10px] font-black uppercase tracking-widest opacity-70">
                    2. Live Populated Output:
                  </span>
                  {activeTemplate.channel === "WhatsApp Script" && (
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(
                        getPersonalizedBody(activeTemplate)
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-emerald-500 dark:text-emerald-400 hover:underline flex items-center space-x-1 cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Open Direct in WhatsApp</span>
                    </a>
                  )}
                </div>

                {/* Email Subject line box (if applicable) */}
                {activeTemplate.subject && (
                  <div className="apple-glass p-3 rounded-xl border border-black/10 dark:border-white/10 text-xs font-mono space-y-1">
                    <span className="text-[10px] font-bold text-amber-500 uppercase block">
                      Subject Line:
                    </span>
                    <p className="font-bold text-current">
                      {getPersonalizedSubject(activeTemplate)}
                    </p>
                  </div>
                )}

                {/* Email / Message Body Box */}
                <div className="relative">
                  <textarea
                    readOnly
                    value={getPersonalizedBody(activeTemplate)}
                    rows={12}
                    className="w-full p-4 bg-black/80 dark:bg-black/90 border border-black/20 dark:border-white/15 rounded-2xl font-mono text-xs text-emerald-400 focus:outline-none leading-relaxed scrollbar-thin resize-none"
                  />
                  <button
                    onClick={() => handleCopy(activeTemplate)}
                    className="absolute top-3 right-3 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[10px] font-bold transition-all flex items-center space-x-1 backdrop-blur-md cursor-pointer"
                  >
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </button>
                </div>
              </div>

              {/* SECTION 3: Strategy & Conversion Tips */}
              <div className="apple-glass p-4 rounded-2xl border border-black/10 dark:border-white/10 space-y-2 text-xs">
                <span className="text-[10px] font-black uppercase text-amber-500 tracking-wider flex items-center space-x-1">
                  <Lightbulb className="h-3.5 w-3.5" />
                  <span>Why This Conversion Strategy Works:</span>
                </span>
                <p className="opacity-90 italic leading-relaxed">
                  {activeTemplate.conversionStrategy}
                </p>

                <div className="pt-2 border-t border-black/10 dark:border-white/10 space-y-1">
                  <span className="text-[10px] font-extrabold opacity-70 block uppercase">
                    Pro Tips for Maximizing Response Rate:
                  </span>
                  <ul className="space-y-1">
                    {activeTemplate.tips.map((tip, idx) => (
                      <li key={idx} className="flex items-start space-x-1.5 opacity-80">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Interactive Subject Line Open-Rate Analyzer Utility */}
          <ScrollReveal delay={0.2}>
            <div className="apple-glass-card rounded-3xl p-6 border border-black/10 dark:border-white/15 space-y-4">
              <div className="flex items-center space-x-2 text-xs font-black text-amber-500 dark:text-amber-400 uppercase tracking-widest">
                <Sliders className="h-4 w-4" />
                <span>Cold Email Subject Line Tester & Open Rate Estimator</span>
              </div>
              <p className="text-xs opacity-75">
                Type your custom email subject line below to test its open-rate score and check for spam trigger words.
              </p>

              <div className="space-y-3">
                <input
                  type="text"
                  value={customSubject}
                  onChange={(e) => setCustomSubject(e.target.value)}
                  placeholder="e.g. Quick question about [Business Name]..."
                  className="w-full px-4 py-2.5 bg-black/5 dark:bg-black/30 border border-black/10 dark:border-white/15 rounded-2xl text-xs text-current font-mono focus:outline-none focus:border-amber-500"
                />

                {/* Score & Feedback */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="apple-glass p-3 rounded-2xl border border-black/10 dark:border-white/10 flex items-center justify-between">
                    <span className="text-xs opacity-80">Predicted Open Rate:</span>
                    <span
                      className={`text-sm font-black ${
                        subjectEval.score >= 70
                          ? "text-emerald-500"
                          : subjectEval.score >= 50
                          ? "text-amber-500"
                          : "text-rose-500"
                      }`}
                    >
                      {subjectEval.score}% Score
                    </span>
                  </div>

                  <div className="apple-glass p-3 rounded-2xl border border-black/10 dark:border-white/10 flex items-center justify-between">
                    <span className="text-xs opacity-80">Personalized:</span>
                    <span className="text-xs font-bold text-emerald-500">
                      {subjectEval.isPersonalized ? "Yes (Good)" : "No (Generic)"}
                    </span>
                  </div>

                  <div className="apple-glass p-3 rounded-2xl border border-black/10 dark:border-white/10 flex items-center justify-between">
                    <span className="text-xs opacity-80">Spam Trigger Risk:</span>
                    <span
                      className={`text-xs font-bold ${
                        subjectEval.hasSpamWords ? "text-rose-500" : "text-emerald-500"
                      }`}
                    >
                      {subjectEval.hasSpamWords ? "High Risk ⚠️" : "Safe ✅"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
};
