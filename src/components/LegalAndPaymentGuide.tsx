import React, { useState } from "react";
import { Currency } from "../types";
import { ShieldCheck, IndianRupee, FileText, CheckCircle2, Copy, Check, Info, Lock, AlertTriangle } from "lucide-react";

interface LegalAndPaymentGuideProps {
  currency: Currency;
}

export const LegalAndPaymentGuide: React.FC<LegalAndPaymentGuideProps> = ({ currency }) => {
  const [copiedContract, setCopiedContract] = useState<boolean>(false);
  const [copiedInvoice, setCopiedInvoice] = useState<boolean>(false);

  const sampleContract = `FREELANCE WEB DEVELOPMENT AGREEMENT (INDIA)

Date: [Date]
Client Name: [Client Business Name / Owner]
Developer Name: [Your Name] (Represented as Independent Freelance Web Developer)

1. SCOPE OF WORK:
The Developer agrees to build an AI-powered web application for the Client including:
- Responsive React Web Application + Tailwind CSS styling
- Server-side Gemini 3.6 Flash API integration
- Lead capture & WhatsApp contact forwarding
- Deployment on Vercel / Cloud Run with custom domain setup

2. PAYMENT TERMS:
- Total Project Fee: [e.g. ₹25,000 INR]
- Advance Payment (50% upfront before work begins): [e.g. ₹12,500 INR]
- Final Payment (50% upon successful live preview test): [e.g. ₹12,500 INR]
- Payment Method: Instant UPI / IMPS to Developer Bank Account

3. INTELLECTUAL PROPERTY:
Upon 100% receipt of payment, all source code and project access rights are transferred to the Client.

4. MAINTENANCE & SUPPORT:
Includes 14 days of post-launch bug fixes. Ongoing monthly maintenance available at [e.g. ₹4,000/month].

Signed by Client: ____________________
Signed by Developer: ____________________`;

  const sampleInvoice = `TAX-EXEMPT FREELANCE INVOICE

Invoice #: INV-2026-001
Date: [Current Date]
From: [Your Name / Brand Name]
UPI ID: [Your UPI ID e.g. yourname@okicici]
Bank: [Bank Name], A/C: [Account Number], IFSC: [IFSC Code]

To: [Client Company Name]
Client Address/GST: [Client Details]

----------------------------------------------------
DESCRIPTION                                AMOUNT
----------------------------------------------------
AI Web Application Development &           ₹25,000.00
Gemini 3.6 Flash API Integration

Monthly Maintenance & Retainer             ₹4,000.00
(First Month)
----------------------------------------------------
SUBTOTAL:                                  ₹29,000.00
TAX (GST Exempt under ₹20L Limit):          ₹0.00
----------------------------------------------------
TOTAL DUE:                                 ₹29,000.00
----------------------------------------------------

Note: Tax exempt under Section 22 of CGST Act (Turnover under ₹20 Lakhs).
Thank you for your business!`;

  const copyText = (text: string, type: "contract" | "invoice") => {
    navigator.clipboard.writeText(text);
    if (type === "contract") {
      setCopiedContract(true);
      setTimeout(() => setCopiedContract(false), 2000);
    } else {
      setCopiedInvoice(true);
      setTimeout(() => setCopiedInvoice(false), 2000);
    }
  };

  return (
    <div className="space-y-8 select-none">
      {/* Header */}
      <div className="apple-glass rounded-3xl p-6 sm:p-8 border border-white/15">
        <div className="flex items-center space-x-3 mb-2">
          <div className="p-3 bg-emerald-500/20 text-emerald-300 rounded-2xl border border-emerald-500/30">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">Legal, Payment & Bank Guide for 17yo Indian Minors</h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Complete clarity on bank accounts, UPI, parent guardian setups, GST tax rules in India, and contract templates.
            </p>
          </div>
        </div>
      </div>

      {/* 4 Core Legal Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1: Bank Accounts & UPI */}
        <div className="apple-glass-card rounded-3xl p-6 space-y-4 border border-white/10">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-blue-500/15 text-blue-300 rounded-2xl border border-blue-500/20">
              <IndianRupee className="h-5 w-5" />
            </div>
            <h3 className="text-base font-black text-white tracking-tight">1. Bank Accounts & UPI for Age 17</h3>
          </div>
          <ul className="space-y-2.5 text-xs text-zinc-300">
            <li className="flex items-start space-x-2.5 apple-glass p-3.5 rounded-2xl border border-white/10">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>Minor Bank Accounts:</strong> Indian banks (HDFC, SBI, ICICI, Axis) allow minors aged 10-17 to open self-operated minor savings accounts with UPI access (up to ₹25,000/day limit).
              </span>
            </li>
            <li className="flex items-start space-x-2.5 apple-glass p-3.5 rounded-2xl border border-white/10">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>Parent Joint Account Option:</strong> Alternatively, create a joint savings account with a parent or guardian. This gives you full, unrestricted access to GPay, PhonePe, and Paytm.
              </span>
            </li>
          </ul>
        </div>

        {/* Card 2: GST & Taxes in India */}
        <div className="apple-glass-card rounded-3xl p-6 space-y-4 border border-white/10">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-amber-500/15 text-amber-300 rounded-2xl border border-amber-500/20">
              <FileText className="h-5 w-5" />
            </div>
            <h3 className="text-base font-black text-white tracking-tight">2. GST & Tax Laws in India</h3>
          </div>
          <ul className="space-y-2.5 text-xs text-zinc-300">
            <li className="flex items-start space-x-2.5 apple-glass p-3.5 rounded-2xl border border-white/10">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>No GST Required Below ₹20 Lakhs:</strong> Under Section 22 of the CGST Act, service providers in India earning less than ₹20 Lakhs per year are 100% exempt from GST registration!
              </span>
            </li>
            <li className="flex items-start space-x-2.5 apple-glass p-3.5 rounded-2xl border border-white/10">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>Income Tax Filing:</strong> Earnings up to ₹3,000,000/year fall in the 0% income tax slab (under Section 87A rebate in the new tax regime).
              </span>
            </li>
          </ul>
        </div>

        {/* Card 3: International Payments (USD) */}
        <div className="apple-glass-card rounded-3xl p-6 space-y-4 border border-white/10">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-purple-500/15 text-purple-300 rounded-2xl border border-purple-500/20">
              <Lock className="h-5 w-5" />
            </div>
            <h3 className="text-base font-black text-white tracking-tight">3. International USD Payments (Upwork / PayPal)</h3>
          </div>
          <ul className="space-y-2.5 text-xs text-zinc-300">
            <li className="flex items-start space-x-2.5 apple-glass p-3.5 rounded-2xl border border-white/10">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>PayPal / Stripe Minor Rules:</strong> Stripe and PayPal require account holders to be 18+. Set up international payment accounts under your parent/guardian's name with their permission.
              </span>
            </li>
            <li className="flex items-start space-x-2.5 apple-glass p-3.5 rounded-2xl border border-white/10">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>Direct Bank Wire (Wise / Swift):</strong> Global clients can send wire transfers directly to your Indian bank account using Wise or Swift codes.
              </span>
            </li>
          </ul>
        </div>

        {/* Card 4: The 50% Advance Rule */}
        <div className="apple-glass-card rounded-3xl p-6 space-y-4 border border-white/10">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-rose-500/15 text-rose-300 rounded-2xl border border-rose-500/20">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <h3 className="text-base font-black text-white tracking-tight">4. The 50% Advance Payment Golden Rule</h3>
          </div>
          <p className="text-xs text-zinc-300 leading-relaxed apple-glass p-4 rounded-2xl border border-white/10">
            Never start building a client project without receiving a 50% advance upfront via UPI. This filters out non-serious clients and ensures you are always compensated for your development time!
          </p>
        </div>
      </div>

      {/* Contract & Invoice Templates */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Template 1: Contract */}
        <div className="apple-glass-card rounded-3xl p-6 space-y-3 border border-white/10">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center space-x-2">
              <FileText className="h-4 w-4 text-amber-400" />
              <span>Freelance Agreement Template</span>
            </h3>
            <button
              onClick={() => copyText(sampleContract, "contract")}
              className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs font-bold border border-amber-500/30 transition-all"
            >
              {copiedContract ? <Check className="h-3.5 w-3.5 text-amber-400" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedContract ? "Copied!" : "Copy Contract"}</span>
            </button>
          </div>
          <div className="apple-glass p-4 rounded-2xl border border-white/10 text-[11px] font-mono text-zinc-200 whitespace-pre-wrap leading-relaxed max-h-72 overflow-y-auto">
            {sampleContract}
          </div>
        </div>

        {/* Template 2: Tax-Exempt Invoice */}
        <div className="apple-glass-card rounded-3xl p-6 space-y-3 border border-white/10">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center space-x-2">
              <FileText className="h-4 w-4 text-emerald-400" />
              <span>Tax-Exempt Indian Invoice Template</span>
            </h3>
            <button
              onClick={() => copyText(sampleInvoice, "invoice")}
              className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs font-bold border border-emerald-500/30 transition-all"
            >
              {copiedInvoice ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedInvoice ? "Copied!" : "Copy Invoice"}</span>
            </button>
          </div>
          <div className="apple-glass p-4 rounded-2xl border border-white/10 text-[11px] font-mono text-zinc-200 whitespace-pre-wrap leading-relaxed max-h-72 overflow-y-auto">
            {sampleInvoice}
          </div>
        </div>
      </div>
    </div>
  );
};
