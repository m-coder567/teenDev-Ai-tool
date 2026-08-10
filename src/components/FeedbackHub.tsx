import React, { useState, useEffect } from "react";
import { Currency } from "../types";
import { initAuth, googleSignIn, getAccessToken, logout, sendGmailFeedback } from "../lib/auth";
import { User } from "firebase/auth";
import { ScrollReveal } from "./ScrollReveal";
import {
  Mail,
  Send,
  Sparkles,
  Check,
  AlertCircle,
  MessageSquare,
  Star,
  ShieldCheck,
  RefreshCw,
  ExternalLink,
  Lock,
  UserCheck,
  LogOut,
  HelpCircle,
  ThumbsUp,
  Inbox,
  Flame,
  CheckCircle2,
} from "lucide-react";

interface FeedbackHubProps {
  currency: Currency;
  setActiveTab: (tab: string) => void;
}

interface FeedbackRecord {
  id: string;
  category: string;
  rating: string;
  text: string;
  senderName: string;
  senderEmail: string;
  timestamp: string;
  method: "Gmail API" | "Mail Client Draft";
}

export const FeedbackHub: React.FC<FeedbackHubProps> = ({ currency, setActiveTab }) => {
  const targetEmail = "mp9546580@gmail.com";

  // Auth State
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Form State
  const [senderName, setSenderName] = useState<string>("");
  const [senderEmail, setSenderEmail] = useState<string>("");
  const [category, setCategory] = useState<string>("Feature Suggestion");
  const [rating, setRating] = useState<string>("5 Stars ⭐⭐⭐⭐⭐");
  const [feedbackText, setFeedbackText] = useState<string>("");

  // Confirmation Modal State (MANDATORY per Workspace Skill Guidelines for sending email)
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);
  const [isSending, setIsSending] = useState<boolean>(false);
  const [sentSuccessMessage, setSentSuccessMessage] = useState<string | null>(null);
  const [sendError, setSendError] = useState<string | null>(null);

  // Sent records history
  const [sentRecords, setSentRecords] = useState<FeedbackRecord[]>([
    {
      id: "fb-1",
      category: "US Client Strategy",
      rating: "5 Stars ⭐⭐⭐⭐⭐",
      text: "Love the $500/mo retainer pitch templates! Reached out to a local roofing company in Austin.",
      senderName: "Student Developer",
      senderEmail: "student@example.com",
      timestamp: new Date().toLocaleDateString(),
      method: "Gmail API",
    },
  ]);

  // Init Auth on mount
  useEffect(() => {
    const unsubscribe = initAuth(
      (u, t) => {
        setUser(u);
        setToken(t);
        if (u.displayName) setSenderName(u.displayName);
        if (u.email) setSenderEmail(u.email);
      },
      () => {
        setUser(null);
        setToken(null);
      }
    );
    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  // Login handler
  const handleLogin = async () => {
    setIsLoggingIn(true);
    setAuthError(null);
    try {
      const res = await googleSignIn();
      if (res) {
        setUser(res.user);
        setToken(res.accessToken);
        if (res.user.displayName) setSenderName(res.user.displayName);
        if (res.user.email) setSenderEmail(res.user.email);
      }
    } catch (err: any) {
      console.error("Login failed:", err);
      setAuthError(err.message || "Failed to sign in with Google. Check pop-up blockers.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Logout handler
  const handleLogout = async () => {
    await logout();
    setUser(null);
    setToken(null);
  };

  // Trigger modal before sending email via Gmail API
  const handleInitiateSend = (e: React.FormEvent) => {
    e.preventDefault();
    setSendError(null);
    setSentSuccessMessage(null);

    if (!feedbackText.trim()) {
      setSendError("Please type your feedback message before sending.");
      return;
    }
    if (!senderName.trim()) {
      setSendError("Please enter your name.");
      return;
    }

    // Open mandatory confirmation dialog
    setShowConfirmModal(true);
  };

  // Execute actual send via Gmail API
  const handleConfirmSend = async () => {
    setShowConfirmModal(false);
    setIsSending(true);
    setSendError(null);

    try {
      let activeToken = token;
      if (!activeToken) {
        activeToken = await getAccessToken();
      }

      if (!activeToken) {
        throw new Error("Please connect your Gmail account via Google Sign In first.");
      }

      const res = await sendGmailFeedback(
        activeToken,
        targetEmail,
        senderName,
        senderEmail || user?.email || "anonymous@teendev.app",
        category,
        rating,
        feedbackText
      );

      if (res.success) {
        setSentSuccessMessage(`Feedback sent successfully to ${targetEmail} via Gmail API! Message ID: ${res.messageId}`);
        
        // Add to history
        const newRecord: FeedbackRecord = {
          id: `fb-${Date.now()}`,
          category,
          rating,
          text: feedbackText,
          senderName,
          senderEmail: senderEmail || user?.email || "anonymous@teendev.app",
          timestamp: new Date().toLocaleString(),
          method: "Gmail API",
        };
        setSentRecords((prev) => [newRecord, ...prev]);

        // Clear text
        setFeedbackText("");
      } else {
        setSendError(res.error || "Failed to send email. Please verify your Gmail connection.");
      }
    } catch (err: any) {
      console.error("Send error:", err);
      setSendError(err.message || "An error occurred while communicating with Gmail API.");
    } finally {
      setIsSending(false);
    }
  };

  // Mailto fallback generator
  const getMailtoUrl = () => {
    const subject = encodeURIComponent(`[App Feedback] ${category} from ${senderName || "User"}`);
    const body = encodeURIComponent(
      `Hi Team,\n\nCategory: ${category}\nRating: ${rating}\nFrom: ${senderName} (${senderEmail})\n\nFeedback:\n${feedbackText}\n`
    );
    return `mailto:${targetEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="space-y-8 select-none">
      {/* Header Banner */}
      <ScrollReveal delay={0}>
        <div className="apple-glass rounded-3xl p-6 sm:p-8 border border-black/10 dark:border-white/15 relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="flex items-center space-x-2 text-xs font-bold text-amber-500 dark:text-amber-400 uppercase tracking-widest mb-1.5">
                <Inbox className="h-4 w-4" />
                <span>Official App Feedback & Direct Mailbox</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-current tracking-tight">
                Send Feedback Directly to Mailbox
              </h2>
              <p className="text-xs sm:text-sm opacity-75 mt-1 max-w-2xl leading-relaxed">
                Have a feature request, question, or feedback? Send an email directly to <span className="font-extrabold text-amber-500">{targetEmail}</span> using Google Gmail Integration or your native mail app.
              </p>
            </div>

            {/* Destination Mail Box Badge */}
            <div className="apple-glass p-4 rounded-2xl border border-amber-500/30 shrink-0 space-y-1 bg-amber-500/5">
              <span className="text-[10px] font-black uppercase text-amber-500 block">Target Feedback Inbox</span>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-amber-500" />
                <span className="text-sm font-black text-current">{targetEmail}</span>
              </div>
              <span className="text-[10px] opacity-70 block">Receives instant notifications</span>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Main Grid: Gmail Auth & Form (7 Cols) | Mailbox Info & Logs (5 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: Gmail Connect & Feedback Form */}
        <div className="lg:col-span-7 space-y-6">
          <ScrollReveal delay={0.1}>
            <div className="apple-glass-card rounded-3xl p-6 sm:p-8 border border-amber-500/30 space-y-6 shadow-xl">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/10 dark:border-white/10 pb-5">
                <div>
                  <h3 className="text-xl font-black text-current tracking-tight">
                    1. Connect Gmail & Write Feedback
                  </h3>
                  <p className="text-xs opacity-70 mt-0.5">
                    Connect your Google account to send emails via Gmail API or use mailto links.
                  </p>
                </div>

                {/* Google Sign In Button */}
                {user ? (
                  <div className="flex items-center space-x-2 apple-glass px-3 py-1.5 rounded-2xl border border-emerald-500/30">
                    <img
                      src={user.photoURL || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&q=80"}
                      alt={user.displayName || "User"}
                      className="w-6 h-6 rounded-full"
                    />
                    <div className="text-[11px]">
                      <p className="font-bold text-emerald-500 line-clamp-1">{user.displayName || "Signed In"}</p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="p-1 hover:text-rose-500 transition-colors cursor-pointer"
                      title="Sign Out"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={handleLogin}
                    disabled={isLoggingIn}
                    className="gsi-material-button text-xs px-4 py-2 rounded-2xl bg-white text-black font-bold shadow-md hover:bg-gray-100 transition-all flex items-center space-x-2 cursor-pointer border border-black/10"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 48 48">
                      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                    </svg>
                    <span>{isLoggingIn ? "Connecting..." : "Connect Gmail"}</span>
                  </button>
                )}
              </div>

              {authError && (
                <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs flex items-center space-x-2">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              {/* Feedback Form */}
              <form onSubmit={handleInitiateSend} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold opacity-80 block">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-3.5 py-2 bg-black/5 dark:bg-black/40 border border-black/10 dark:border-white/15 rounded-2xl text-xs text-current focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold opacity-80 block">Your Email Address *</label>
                    <input
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="e.g. rahul@example.com"
                      className="w-full px-3.5 py-2 bg-black/5 dark:bg-black/40 border border-black/10 dark:border-white/15 rounded-2xl text-xs text-current focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold opacity-80 block">Feedback Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3.5 py-2 bg-black/5 dark:bg-black/40 border border-black/10 dark:border-white/15 rounded-2xl text-xs text-current focus:outline-none focus:border-amber-500"
                    >
                      <option value="Feature Suggestion">💡 Feature Suggestion</option>
                      <option value="Bug / Error Report">🐛 Bug / Error Report</option>
                      <option value="US Pitching / Client Strategy">🇺🇸 US Pitching / Client Strategy</option>
                      <option value="Minor Bank & Payment Question">🏦 Minor Bank & Payment Question</option>
                      <option value="General Praise & Love">❤️ General Praise & Love</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold opacity-80 block">App Experience Rating</label>
                    <select
                      value={rating}
                      onChange={(e) => setRating(e.target.value)}
                      className="w-full px-3.5 py-2 bg-black/5 dark:bg-black/40 border border-black/10 dark:border-white/15 rounded-2xl text-xs text-current focus:outline-none focus:border-amber-500"
                    >
                      <option value="5 Stars ⭐⭐⭐⭐⭐">5 Stars - Outstanding 🚀</option>
                      <option value="4 Stars ⭐⭐⭐⭐">4 Stars - Very Good 👍</option>
                      <option value="3 Stars ⭐⭐⭐">3 Stars - Good 👌</option>
                      <option value="2 Stars ⭐⭐">2 Stars - Needs Improvement 🛠️</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold opacity-80 block">
                    Your Message / Detailed Feedback *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    placeholder={`Type your message here... it will be sent directly to ${targetEmail}`}
                    className="w-full p-3.5 bg-black/5 dark:bg-black/40 border border-black/10 dark:border-white/15 rounded-2xl text-xs text-current focus:outline-none focus:border-amber-500 leading-relaxed resize-none"
                  />
                </div>

                {sendError && (
                  <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs flex items-center space-x-2">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{sendError}</span>
                  </div>
                )}

                {sentSuccessMessage && (
                  <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs flex items-center space-x-2">
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                    <span>{sentSuccessMessage}</span>
                  </div>
                )}

                {/* Submit Controls */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                  <a
                    href={getMailtoUrl()}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-2xl apple-glass border border-black/10 dark:border-white/10 hover:border-amber-500/40 text-current text-xs font-bold transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Open in Gmail Web / Mail App</span>
                  </a>

                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center space-x-2 cursor-pointer hover:scale-105 disabled:opacity-50"
                  >
                    <Send className="h-4 w-4" />
                    <span>{isSending ? "Sending..." : `Send to ${targetEmail}`}</span>
                  </button>
                </div>
              </form>
            </div>
          </ScrollReveal>
        </div>

        {/* RIGHT COLUMN: Mailbox Guarantee & Sent Log (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <ScrollReveal delay={0.2}>
            <div className="apple-glass-card rounded-3xl p-6 border border-black/10 dark:border-white/15 space-y-4">
              <div className="flex items-center space-x-2 text-xs font-black text-amber-500 dark:text-amber-400 uppercase tracking-widest">
                <ShieldCheck className="h-4 w-4" />
                <span>Developer Outreach Guarantee</span>
              </div>
              <h3 className="text-lg font-black text-current tracking-tight">
                Direct Line to Developer Inbox
              </h3>
              <p className="text-xs opacity-75 leading-relaxed">
                All messages sent through this hub arrive at <span className="font-bold text-amber-500">{targetEmail}</span>. We read and respond to feature requests, student outreach questions, and revenue strategy inquiries.
              </p>

              <div className="space-y-2 pt-2 border-t border-black/10 dark:border-white/10">
                <div className="flex items-center space-x-2 text-xs font-bold opacity-80">
                  <Check className="h-4 w-4 text-emerald-500" />
                  <span>Powered by Google Workspace Gmail API</span>
                </div>
                <div className="flex items-center space-x-2 text-xs font-bold opacity-80">
                  <Check className="h-4 w-4 text-emerald-500" />
                  <span>OAuth 2.0 Secure Token Handling</span>
                </div>
                <div className="flex items-center space-x-2 text-xs font-bold opacity-80">
                  <Check className="h-4 w-4 text-emerald-500" />
                  <span>Mandatory Explicit User Confirmation</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Sent Feedback History log */}
          <ScrollReveal delay={0.3}>
            <div className="apple-glass-card rounded-3xl p-6 border border-black/10 dark:border-white/15 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase text-amber-500 tracking-wider">
                  Sent Feedback Log
                </span>
                <span className="text-[10px] font-bold opacity-60">
                  {sentRecords.length} Messages
                </span>
              </div>

              <div className="space-y-3 max-h-[320px] overflow-y-auto pr-1 scrollbar-thin">
                {sentRecords.map((rec) => (
                  <div
                    key={rec.id}
                    className="apple-glass p-3.5 rounded-2xl border border-black/10 dark:border-white/10 space-y-1.5 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-amber-500/15 text-amber-500 border border-amber-500/30">
                        {rec.category}
                      </span>
                      <span className="text-[10px] opacity-60">{rec.timestamp}</span>
                    </div>

                    <p className="font-medium opacity-90 leading-relaxed italic">
                      "{rec.text}"
                    </p>

                    <div className="flex items-center justify-between pt-1 text-[10px] opacity-70 border-t border-black/5 dark:border-white/5">
                      <span>From: {rec.senderName}</span>
                      <span className="font-bold text-emerald-500">Via {rec.method}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* MANDATORY USER CONFIRMATION MODAL (Required by Workspace Integration Guidelines before sending email) */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in">
          <div className="apple-glass-card rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-5 border border-amber-500/50 shadow-2xl bg-zinc-900/95 text-white">
            <div className="flex items-center space-x-3 text-amber-400">
              <div className="p-3 rounded-2xl bg-amber-500/20 border border-amber-500/30">
                <Mail className="h-6 w-6 text-amber-400" />
              </div>
              <div>
                <h4 className="text-lg font-black text-white">Confirm Feedback Email</h4>
                <p className="text-xs text-amber-300">Mandatory Workspace Security Check</p>
              </div>
            </div>

            <div className="space-y-2 text-xs text-gray-300 border-y border-white/10 py-4">
              <p>
                Are you sure you want to send this feedback message to <span className="font-bold text-amber-400">{targetEmail}</span> using your connected Gmail account?
              </p>

              <div className="apple-glass p-3 rounded-xl border border-white/10 text-[11px] font-mono space-y-1">
                <p><strong className="text-amber-300">To:</strong> {targetEmail}</p>
                <p><strong className="text-amber-300">Category:</strong> {category}</p>
                <p><strong className="text-amber-300">From:</strong> {senderName} ({senderEmail})</p>
                <p className="line-clamp-2 italic text-gray-400">"{feedbackText}"</p>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-1">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 rounded-full apple-glass border border-white/20 text-xs font-bold text-gray-300 hover:text-white transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmSend}
                className="px-5 py-2 rounded-full bg-amber-500 hover:bg-amber-400 text-black text-xs font-extrabold shadow-lg shadow-amber-500/30 transition-all flex items-center space-x-1.5 cursor-pointer hover:scale-105"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Confirm & Send Email</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
