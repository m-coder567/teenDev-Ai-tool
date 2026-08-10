export interface AINewsItem {
  id: string;
  title: string;
  category: "US Market Trends" | "Arbitrage & Margins" | "Tech Breakthrough" | "Student Freelancing";
  date: string;
  source: string;
  summary: string;
  keyTakeaway: string;
  usMarketMarginImpact: string;
  readTime: string;
  tag: string;
}

export interface YoutubeAICourse {
  id: string;
  title: string;
  channelName: string;
  language: "Hindi" | "English" | "Hinglish" | "Tamil" | "Telugu" | "Bengali" | "Spanish";
  languageFlag: string;
  topic: "AI Web Apps" | "Gemini API SDK" | "Full-Stack Express/Vite" | "Client Pitching" | "Prompt Engineering" | "Cloud Run Deploy";
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  youtubeUrl: string;
  youtubeVideoId: string;
  description: string;
  keyTopics: string[];
  recommendedFor: string;
}

export class AINewsData {
  static news: AINewsItem[] = [
    {
      id: "news-1",
      title: "US SMBs Surge: 68% of US Local Businesses Adopting Custom AI Chat Agents in 2026",
      category: "US Market Trends",
      date: "August 2026",
      source: "TechCrunch AI & US SMB Intelligence Report",
      summary: "Small businesses across the United States (dental clinics, roofing contractors, law offices, and local gyms) are replacing static contact forms with custom 24/7 AI lead-qualification bots.",
      keyTakeaway: "US business owners prefer paying $300 - $800/month recurring retainers to solo developers rather than hiring $4,000/mo full-time staff.",
      usMarketMarginImpact: "Gross Margin: 94% • Average Retainer: $500/mo (₹43,000) • API Cost: ~$12/mo (₹1,000)",
      readTime: "3 min read",
      tag: "🔥 High Demand",
    },
    {
      id: "news-2",
      title: "Gemini 3.6 Flash Price Deflation Yields Unprecedented 96% Profit Margins",
      category: "Arbitrage & Margins",
      date: "August 2026",
      source: "Google AI Developer Blog",
      summary: "With Google's latest Gemini 3.6 Flash model pricing at $0.075 per 1 million input tokens, developer overhead has fallen to pennies per thousand customer interactions.",
      keyTakeaway: "Indian student developers can operate custom client bots with essentially zero infrastructure cost, unlocking pure profit arbitrage.",
      usMarketMarginImpact: "100k customer messages costs under $2.50 in Gemini API fees while generating $600+ in client revenue.",
      readTime: "2 min read",
      tag: "💰 Pure Arbitrage",
    },
    {
      id: "news-3",
      title: "Cross-Border Freelance Boom: Teen Developers Monetizing US & Global Clients",
      category: "Student Freelancing",
      date: "July 2026",
      source: "Global Freelancer Economy Report",
      summary: "High school and college students in India are leveraging legal parent co-signed PayPal/Stripe accounts and Razorpay International to charge US clients in USD while building locally.",
      keyTakeaway: "Age is no longer a barrier when delivering high-converting AI widgets. US clients care about fast turnaround (24-48 hrs) and clear ROI.",
      usMarketMarginImpact: "1 US client ($500/mo) equals 2.5x the average entry-level developer salary in Tier-2 Indian cities.",
      readTime: "4 min read",
      tag: "🚀 Student Boom",
    },
    {
      id: "news-4",
      title: "DeepSeek R1 & Open-Source Reasoning Engines Challenge Enterprise Consultancies",
      category: "Tech Breakthrough",
      date: "August 2026",
      source: "AI Developer Review",
      summary: "Open-weight reasoning models hosted via Groq and OpenRouter allow solo devs to offer complex multi-step reasoning bots (for tax filing, legal summary, codegen) at fraction of traditional costs.",
      keyTakeaway: "You can combine Gemini 3.6 Flash for instant responses with DeepSeek R1 for deep reasoning in a hybrid backend architecture.",
      usMarketMarginImpact: "Enables selling $1,500/mo High-Ticket Enterprise Legal & Financial AI suites to US boutique accounting firms.",
      readTime: "3 min read",
      tag: "🧠 Deep Reasoning",
    },
    {
      id: "news-5",
      title: "Voice AI & B2B WhatsApp Automation Surge in Asian & Middle East Markets",
      category: "US Market Trends",
      date: "August 2026",
      source: "VentureBeat B2B AI Index",
      summary: "While US clients prioritize web widgets and email AI follow-ups, Indian and Gulf regional businesses (Dubai, Singapore, Mumbai) are heavily buying WhatsApp AI order bots and automated booking systems.",
      keyTakeaway: "Diversify your pitch: Web AI agents for US/UK clients ($500/mo), WhatsApp AI automation for Indian/UAE clients (₹15,000/mo).",
      usMarketMarginImpact: "Indian client retainers average ₹10,000 - ₹25,000/mo with 90%+ margins on local cloud run instances.",
      readTime: "3 min read",
      tag: "🌍 Global Demand",
    },
  ];

  static courses: YoutubeAICourse[] = [
    {
      id: "course-1",
      title: "Full-Stack AI App Development with Gemini API & React (Full Course)",
      channelName: "CodeWithHarry",
      language: "Hindi",
      languageFlag: "🇮🇳",
      topic: "Gemini API SDK",
      duration: "2 hr 45 min",
      level: "Beginner",
      youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      youtubeVideoId: "Gda802Gj4S8",
      description: "Learn how to build full-stack AI web applications using Google Gemini API, Node.js, Express backend, and React Vite frontend from scratch in Hindi.",
      keyTopics: ["Gemini 3.6 Flash SDK", "Express Server Proxy", "React + Tailwind UI", "Handling System Instructions"],
      recommendedFor: "Students looking to understand the core Gemini API integration in plain Hindi.",
    },
    {
      id: "course-2",
      title: "Build & Deploy Full Stack Web AI Apps with Gemini 3.6 & Vite",
      channelName: "FreeCodeCamp",
      language: "English",
      languageFlag: "🌐",
      topic: "AI Web Apps",
      duration: "3 hr 15 min",
      level: "Intermediate",
      youtubeUrl: "https://www.youtube.com/watch?v=2Lp4mK0sI28",
      youtubeVideoId: "2Lp4mK0sI28",
      description: "Complete hands-on masterclass on creating AI SaaS web apps using React, Tailwind CSS, Express, and Google GenAI SDK. Includes production deployment steps.",
      keyTopics: ["Secure API Key handling", "Full-Stack Vite Express", "Streaming AI Responses", "Deploy to Cloud Run"],
      recommendedFor: "Developers wanting a step-by-step English tutorial for clean SaaS architecture.",
    },
    {
      id: "course-3",
      title: "How to Sell AI Services to US Clients & Get $500/mo Retainers (Complete Guide)",
      channelName: "Hitesh Choudhary (Chai aur Code)",
      language: "Hinglish",
      languageFlag: "🇮🇳",
      topic: "Client Pitching",
      duration: "1 hr 30 min",
      level: "Beginner",
      youtubeUrl: "https://www.youtube.com/watch?v=1sA3_5fJ0_I",
      youtubeVideoId: "1sA3_5fJ0_I",
      description: "Learn client outreach techniques, writing high-converting cold emails, setting up PayPal/Stripe payment links from India, and pitching AI bots to local US businesses.",
      keyTopics: ["US Client Outreach", "Cold Emails that Convert", "Legal Payments for Indian Students", "Pricing Strategy"],
      recommendedFor: "Teen & college developers wanting to monetize their technical skills with real paying clients.",
    },
    {
      id: "course-4",
      title: "React JS + AI Chatbot Integration Tutorial in Tamil (தமிழ்)",
      channelName: "Error Makes Clever Academy",
      language: "Tamil",
      languageFlag: "🇮🇳",
      topic: "AI Web Apps",
      duration: "1 hr 45 min",
      level: "Beginner",
      youtubeUrl: "https://www.youtube.com/watch?v=vLqTf2b6G4o",
      youtubeVideoId: "vLqTf2b6G4o",
      description: "Learn how to build interactive AI chatbot web applications using React JS and AI APIs explained clearly in Tamil with project codebase.",
      keyTopics: ["React Component State", "API Fetch Hooks", "Custom Chat UI Styling", "Mobile Responsive Layout"],
      recommendedFor: "Tamil-speaking students starting their web development and AI journey.",
    },
    {
      id: "course-5",
      title: "Full Stack AI Web Development Course in Telugu (తెలుగు)",
      channelName: "NxtWave / Vamsi Bhavani",
      language: "Telugu",
      languageFlag: "🇮🇳",
      topic: "Full-Stack Express/Vite",
      duration: "2 hr 10 min",
      level: "Intermediate",
      youtubeUrl: "https://www.youtube.com/watch?v=eB8S_d95k8I",
      youtubeVideoId: "eB8S_d95k8I",
      description: "Comprehensive step-by-step tutorial on building modern web apps with Node.js, React, and Google GenAI APIs explained in Telugu.",
      keyTopics: ["Node.js Server Setup", "Rest API Routes", "Integrating AI Models", "Deploying Online"],
      recommendedFor: "Telugu-speaking student developers building their first AI portfolio project.",
    },
    {
      id: "course-6",
      title: "Gemini API Full Tutorial in Bengali (বাংলায় AI Development)",
      channelName: "Learn with Sumit",
      language: "Bengali",
      languageFlag: "🇮🇳",
      topic: "Gemini API SDK",
      duration: "1 hr 55 min",
      level: "Beginner",
      youtubeUrl: "https://www.youtube.com/watch?v=gT8Y5k08M9Y",
      youtubeVideoId: "gT8Y5k08M9Y",
      description: "Master Google's Gemini API SDK and integrate smart AI capabilities into your JavaScript & React applications with clear Bengali instructions.",
      keyTopics: ["Gemini GenAI Client", "Prompt Structuring", "Async API Calls", "Error Handling"],
      recommendedFor: "Bengali students and developers learning AI web development.",
    },
    {
      id: "course-7",
      title: "Curso de Desarrollo Web con IA y Gemini API en Español (Spanish)",
      channelName: "midudev",
      language: "Spanish",
      languageFlag: "🇪🇸",
      topic: "AI Web Apps",
      duration: "2 hr 20 min",
      level: "Intermediate",
      youtubeUrl: "https://www.youtube.com/watch?v=pD4J_a004q0",
      youtubeVideoId: "pD4J_a004q0",
      description: "Aprende a construir aplicaciones web completas utilizando React, Tailwind CSS y la API de Gemini de Google explicadas en Español.",
      keyTopics: ["Integradación de Gemini API", "React Hooks & State", "Tailwind CSS Design", "Despliegue en Producción"],
      recommendedFor: "Spanish-speaking student developers and freelancers worldwide.",
    },
    {
      id: "course-8",
      title: "Cloud Run & Vercel Production Deployment for AI Full-Stack Apps",
      channelName: "Fireship",
      language: "English",
      languageFlag: "🌐",
      topic: "Cloud Run Deploy",
      duration: "45 min",
      level: "Advanced",
      youtubeUrl: "https://www.youtube.com/watch?v=r32m_d5pS7I",
      youtubeVideoId: "r32m_d5pS7I",
      description: "Fast-paced masterclass on bundling Node/Express + Vite applications into Docker containers and deploying to Google Cloud Run and Vercel with HTTPS.",
      keyTopics: ["Docker Containerization", "Esbuild Server Bundle", "Environment Secrets Management", "Production Optimization"],
      recommendedFor: "Developers ready to deploy live client projects on production cloud servers.",
    },
  ];
}
