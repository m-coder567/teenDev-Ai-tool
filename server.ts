import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini AI Client
const getGenAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// Healthcheck API
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// AI Client Pitch & Proposal Generator Endpoint
app.post("/api/generate-pitch", async (req, res) => {
  try {
    const { clientType, targetMarket, techStack, budgetTier, currency, languagePreference } = req.body;

    const ai = getGenAI();
    if (!ai) {
      return res.status(500).json({
        error: "GEMINI_API_KEY is missing. Please set it in Settings > Secrets.",
      });
    }

    const prompt = `You are an expert freelance consultant advising a 17-year-old Indian student web developer who is freelancing.
Generate a tailored, high-converting client pitch and project proposal breakdown for the following lead:

- Target Client Industry/Business: ${clientType || "Local Indian Coaching Institute / Business"}
- Location/Market: ${targetMarket || "Tier-1 / Tier-2 City in India (e.g. Delhi, Bangalore, Jaipur)"}
- Recommended Tech Stack: ${techStack || "React + Tailwind + Express + Gemini 3.6 Flash API"}
- Target Budget Tier: ${budgetTier || "₹15,000 - ₹40,000 INR ($200 - $500 USD)"}
- Preferred Currency: ${currency || "INR"}
- Language/Tone for Pitch: ${languagePreference || "Professional Hinglish + English (Standard Indian Business Tone)"}

Please output a structured JSON response with the following keys:
1. "clientPainPoints": Array of 3 key business problems this client faces that AI can solve.
2. "proposedSolution": Short high-impact headline and detailed solution description.
3. "featureScope": Array of 4-5 concrete features to build.
4. "recommendedPricing": Object with "upfrontFee" (e.g., "₹25,000"), "monthlyRetainer" (e.g., "₹4,000/mo for maintenance & API tokens"), "deliveryTime" (e.g., "7 days").
5. "coldEmailScript": A high-converting cold email template ready to send.
6. "whatsappScript": A concise, polite WhatsApp / Instagram DM message in Hinglish / Indian business tone.
7. "objectionHandling": Array of 2 common client objections (e.g., "Is AI safe?", "Why hire a student?") with winning responses.
8. "aiModelToSell": Name of the recommended model (e.g. Gemini 3.6 Flash / Claude 3.5 Sonnet) and justification of why it's cost-effective for them.

Ensure the output is valid JSON without markdown formatting backticks if possible, or clean JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const responseText = response.text || "{}";
    const data = JSON.parse(responseText);

    return res.json({ success: true, data });
  } catch (err: any) {
    console.error("Error generating client pitch:", err);
    return res.status(500).json({
      error: "Failed to generate pitch",
      details: err?.message || String(err),
    });
  }
});

// Interactive AI Chatbot Support Endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { messages, userContext } = req.body;

    const ai = getGenAI();
    if (!ai) {
      return res.status(500).json({
        error: "GEMINI_API_KEY is missing. Please set it in Settings > Secrets.",
      });
    }

    const systemInstruction = `You are "TeenDev AI Copilot", an elite, friendly, and practical AI mentor created to guide a 17-year-old Indian student web developer to earn ₹50,000 - ₹2,50,000+/month.
You speak in a crisp, energetic, encouraging Apple-like professional tone with occasional natural Indian tech terms or Hinglish if requested.
You excel at:
- Freelance client acquisition (WhatsApp outreach, cold DMs to local businesses in Tier 1/2/3 Indian cities).
- Pricing & negotiation (how to price AI web apps, monthly retainers, UPI 50% advance).
- Technical architecture (React, Tailwind CSS, Express, Gemini 3.6 Flash API, Vercel/Cloud Run deployment).
- Legal & Banking for 17yo minors (minor savings accounts, parent joint accounts, GST exemption under ₹20L CGST Act Section 22).
- Explaining AI models (Gemini 3.6 Flash vs OpenAI GPT-4o vs Claude) in non-tech terms to business owners.

Keep answers concise, scannable with bullet points, actionable, and encouraging. Give exact scripts, code snippets, or pricing numbers whenever relevant.`;

    const formattedHistory = (messages || []).map((m: { role: string; text: string }) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.text }],
    }));

    // If context provided, append system prompt/context to last message or systemInstruction
    const chatContents = [
      {
        role: "user",
        parts: [{ text: `System Instruction: ${systemInstruction}\nCurrent Context: Currency=${userContext?.currency || 'INR'}.\nUser Inquiry: ${messages[messages.length - 1]?.text || 'Hello'}` }],
      }
    ];

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: formattedHistory.length > 0 ? formattedHistory : chatContents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const reply = response.text || "I'm ready to help you land your next AI web dev client!";
    return res.json({ success: true, reply });
  } catch (err: any) {
    console.error("Error in AI chat endpoint:", err);
    return res.status(500).json({
      error: "Failed to communicate with AI Chatbot",
      details: err?.message || String(err),
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
