import React, { useState, useRef, useEffect } from "react";
import { Currency } from "../types";
import { Sparkles, Send, Bot, User, X, Minimize2, Maximize2, RefreshCw, Copy, Check, MessageSquare, ArrowRight, Zap, ShieldAlert, ChevronRight } from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
}

interface AIChatbotWidgetProps {
  currency: Currency;
  activeTab?: string;
  setActiveTab?: (tab: string) => void;
}

export const AIChatbotWidget: React.FC<AIChatbotWidgetProps> = ({ currency, activeTab, setActiveTab }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isMinimized, setIsMinimized] = useState<boolean>(false);
  const [inputMessage, setInputMessage] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-1",
      role: "assistant",
      text: "👋 Hey there! I'm your **TeenDev AI Copilot**.\n\nAsk me anything about landing your first client in India, pricing Gemini AI web apps, writing cold WhatsApp DMs, or setting up UPI bank payments for age 17!",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const presetQuestions = [
    "How do I pitch my 1st local business in India?",
    "What should I price a Gemini 3.6 Flash web app in INR?",
    "How to respond when a client asks 'Why hire a student?'",
    "How to collect 50% UPI advance safely as a minor?",
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputMessage).trim();
    if (!query || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMessage("");
    setIsLoading(true);

    try {
      const historyForApi = messages.concat(userMsg).map((m) => ({
        role: m.role === "user" ? "user" : "model",
        text: m.text,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: historyForApi,
          userContext: { currency, activeTab },
        }),
      });

      const data = await res.json();

      if (data.success && data.reply) {
        const botMsg: ChatMessage = {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          text: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((prev) => [...prev, botMsg]);
      } else {
        throw new Error(data.error || "Failed to receive response");
      }
    } catch (error: any) {
      console.error("Error sending message:", error);
      const errorMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        text: "⚠️ Sorry! I couldn't connect to Gemini AI. Make sure your `GEMINI_API_KEY` is configured in Settings > Secrets.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 font-sans select-none">
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center space-x-3 px-4 py-3 rounded-full apple-glass border border-white/20 text-white shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300"
        >
          <div className="relative flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-tr from-amber-500 via-orange-500 to-indigo-600 p-0.5 shadow-lg shadow-orange-500/30">
            <div className="h-full w-full bg-black rounded-full flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-amber-300 animate-pulse" />
            </div>
          </div>
          <div className="text-left hidden sm:block pr-1">
            <span className="block text-xs font-black tracking-wide text-white group-hover:text-amber-300 transition-colors">
              Ask AI Mentor
            </span>
            <span className="block text-[10px] text-zinc-400 font-medium">
              Live Gemini Copilot
            </span>
          </div>
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-black"></span>
          </span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          className={`w-[92vw] sm:w-[420px] apple-glass rounded-3xl border border-white/15 shadow-2xl flex flex-col transition-all duration-300 overflow-hidden ${
            isMinimized ? "h-16" : "h-[580px] max-h-[85vh]"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-zinc-950/80 border-b border-white/10">
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-amber-500 to-indigo-600 p-0.5 flex items-center justify-center">
                <div className="h-full w-full bg-black rounded-[10px] flex items-center justify-center">
                  <Bot className="h-4 w-4 text-amber-400" />
                </div>
              </div>
              <div>
                <div className="flex items-center space-x-1.5">
                  <h3 className="text-xs font-black text-white tracking-wide">TeenDev AI Copilot</h3>
                  <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    Gemini 3.6
                  </span>
                </div>
                <p className="text-[10px] text-zinc-400">Freelance & Client Mentor</p>
              </div>
            </div>

            <div className="flex items-center space-x-1">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
                title={isMinimized ? "Expand" : "Minimize"}
              >
                {isMinimized ? <Maximize2 className="h-3.5 w-3.5" /> : <Minimize2 className="h-3.5 w-3.5" />}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-zinc-400 hover:text-rose-400 rounded-lg hover:bg-white/10 transition-colors"
                title="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Message History */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs">
                {messages.map((m) => {
                  const isUser = m.role === "user";
                  return (
                    <div
                      key={m.id}
                      className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                    >
                      <div
                        className={`max-w-[88%] rounded-2xl p-3.5 space-y-1 ${
                          isUser
                            ? "bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-medium rounded-tr-none shadow-md shadow-amber-500/10"
                            : "apple-glass-card text-zinc-200 rounded-tl-none border border-white/10"
                        }`}
                      >
                        <div className="flex items-center justify-between text-[10px] opacity-70 mb-1 border-b border-white/10 pb-1">
                          <span className="font-bold flex items-center space-x-1">
                            {isUser ? (
                              <>
                                <User className="h-3 w-3" />
                                <span>You</span>
                              </>
                            ) : (
                              <>
                                <Bot className="h-3 w-3 text-amber-400" />
                                <span className="text-amber-300">AI Mentor</span>
                              </>
                            )}
                          </span>
                          <div className="flex items-center space-x-1">
                            <span>{m.timestamp}</span>
                            {!isUser && (
                              <button
                                onClick={() => handleCopyText(m.text, m.id)}
                                className="ml-1 text-zinc-400 hover:text-white transition-colors"
                                title="Copy response"
                              >
                                {copiedId === m.id ? (
                                  <Check className="h-3 w-3 text-emerald-400" />
                                ) : (
                                  <Copy className="h-3 w-3" />
                                )}
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="whitespace-pre-wrap leading-relaxed text-[11px] font-sans">
                          {m.text}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {isLoading && (
                  <div className="flex items-start space-x-2">
                    <div className="apple-glass-card rounded-2xl rounded-tl-none p-3 border border-white/10 flex items-center space-x-2">
                      <Sparkles className="h-4 w-4 text-amber-400 animate-spin" />
                      <span className="text-xs text-zinc-400 font-medium">AI Copilot is thinking...</span>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick Preset Prompt Chips */}
              <div className="px-3 py-2 bg-zinc-950/60 border-t border-white/5 overflow-x-auto scrollbar-none flex space-x-1.5">
                {presetQuestions.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(q)}
                    disabled={isLoading}
                    className="shrink-0 text-[10px] font-medium px-2.5 py-1 rounded-full apple-glass text-zinc-300 hover:text-amber-300 hover:border-amber-500/40 transition-all flex items-center space-x-1"
                  >
                    <span>{q}</span>
                    <ChevronRight className="h-3 w-3 opacity-60" />
                  </button>
                ))}
              </div>

              {/* Input Box */}
              <div className="p-3 bg-zinc-950/90 border-t border-white/10 flex items-center space-x-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Ask AI Copilot anything about freelancing..."
                  disabled={isLoading}
                  className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/30 transition-all"
                />
                <button
                  onClick={() => handleSendMessage()}
                  disabled={isLoading || !inputMessage.trim()}
                  className="p-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-md shadow-amber-500/20"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
