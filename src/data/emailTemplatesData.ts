export interface OutreachTemplate {
  id: string;
  title: string;
  category:
    | "US SMBs & High-Ticket"
    | "Local Indian Businesses"
    | "Healthcare & Dental"
    | "Real Estate"
    | "E-Commerce & Shopify"
    | "Follow-Ups & Deposit";
  channel: "Cold Email" | "WhatsApp Script" | "LinkedIn DM" | "Phone Script" | "Proposal & Contract";
  subject?: string;
  targetAudience: string;
  conversionStrategy: string;
  placeholders: { key: string; label: string; defaultValue: string }[];
  bodyTemplate: string;
  tips: string[];
}

export const OUTREACH_TEMPLATES: OutreachTemplate[] = [
  {
    id: "template-us-smb-cold-email",
    title: "US Local SMB Cold Email: 24/7 AI Lead Qualifier Bot",
    category: "US SMBs & High-Ticket",
    channel: "Cold Email",
    subject: "Quick question about [Business Name]'s lead response time after hours",
    targetAudience: "US Small Businesses (Roofers, HVAC, Law Firms, Dentists, Gyms)",
    conversionStrategy: "Highlights lost revenue from missed calls after 5 PM and offers a 2-minute live demo recording.",
    placeholders: [
      { key: "Business Name", label: "Business Name", defaultValue: "Apex Roofing Specialists" },
      { key: "City", label: "City/State", defaultValue: "Austin, TX" },
      { key: "Owner Name", label: "Owner Name", defaultValue: "Mr. Miller" },
      { key: "Demo Link", label: "Loom Demo Link", defaultValue: "https://loom.com/share/demo123" },
      { key: "Your Name", label: "Your Name", defaultValue: "Rahul Sharma" },
      { key: "Your Agency", label: "Your Agency Name", defaultValue: "ApexAI Solutions" },
    ],
    bodyTemplate: `Hi [Owner Name],

I was reviewing [Business Name] on Google Maps in [City] and noticed your glowing 4.9-star reviews!

I had a quick question: when potential clients reach out through your website after 5:00 PM or on weekends, how quickly does your team usually follow up?

Studies show 78% of US homeowners hire whichever contractor or provider responds first within 5 minutes. Most local businesses lose 10-15 high-paying leads every week simply because nobody is answering website inquiries live at night.

I built a custom 24/7 AI Lead Assistant specifically for businesses like [Business Name]. It greets visitors, answers questions about your services, and automatically books appointments directly into your Google Calendar.

I recorded a quick 60-second video showing how [Business Name]'s custom AI bot works live:
👉 [Demo Link]

Would you be open to a brief 5-minute chat this Thursday to see if this could add an extra $5,000–$10,000 in monthly revenue for [Business Name]?

Best regards,

[Your Name]
Founder, [Your Agency]
WhatsApp / Call: +91 9876543210`,
    tips: [
      "Keep subject lines in lowercase or natural sentence case so it looks human, not spammy.",
      "Always attach a short 60-second Loom screen recording showing their actual website with a mock widget.",
      "Follow up twice (Day 3 and Day 7) if you don't receive a reply.",
    ],
  },
  {
    id: "template-india-coaching-whatsapp",
    title: "Indian Coaching Institute & Gym WhatsApp Pitch (High Conversion)",
    category: "Local Indian Businesses",
    channel: "WhatsApp Script",
    targetAudience: "Coaching Centers, Gyms, Yoga Studios, Salons in Tier 1 & Tier 2 Indian Cities",
    conversionStrategy: "Addresses parent/student inquiries on WhatsApp directly with zero delay, saving receptionist time.",
    placeholders: [
      { key: "Owner Name", label: "Owner / Director Name", defaultValue: "Sharma Sir" },
      { key: "Institute Name", label: "Institute / Business Name", defaultValue: "Pinnacle Academy" },
      { key: "City", label: "City Name", defaultValue: "Kota" },
      { key: "Your Name", label: "Your Name", defaultValue: "Aman Gupta" },
      { key: "Demo Video", label: "WhatsApp Demo Link", defaultValue: "https://youtu.be/demo_video" },
    ],
    bodyTemplate: `Pranam [Owner Name]! 🙏

I am [Your Name], an AI developer based in India. I saw [Institute Name] in [City] and love your outstanding student results!

Direct Question: How many prospective students or parents message your WhatsApp every day asking for Fee Structure, Batch Timings, and Demo Class details?

Usually, front desk staff take 2 to 4 hours to reply. In that time, students often message 2 other coaching institutes!

I built an Automatic WhatsApp AI Bot for [Institute Name] that:
1. Instantly replies to parents 24/7 in Hindi & English
2. Shares Course Prospectus PDF & Fee Details
3. Collects Student Name, Class, and Phone Number automatically

Here is a 45-second video of how the bot replies instantly:
▶️ [Demo Video]

Can I set up a FREE 2-day live demo for [Institute Name] on your number? No advance fee needed.

Best regards,
[Your Name]
AI Web Developer | Phone: +91 9876543210`,
    tips: [
      "Use polite Hindi/English greetings like 'Pranam' or 'Namaste' for traditional business owners.",
      "Highlighting a FREE 2-day live trial removes 100% of risk for local Indian shop owners.",
      "Include a direct video link showing the WhatsApp chatbot in action.",
    ],
  },
  {
    id: "template-us-dental-cold-email",
    title: "Dental & Healthcare Clinic AI Booking Agent Pitch",
    category: "Healthcare & Dental",
    channel: "Cold Email",
    subject: "Automating emergency patient bookings for [Business Name]",
    targetAudience: "Dental Clinics, Orthodontists, Chiropractic Centers in US & UK",
    conversionStrategy: "Focuses on high-value emergency dental treatments ($1,500+ procedures) booked after clinic hours.",
    placeholders: [
      { key: "Doctor Name", label: "Doctor / Manager Name", defaultValue: "Dr. Henderson" },
      { key: "Clinic Name", label: "Clinic Name", defaultValue: "BrightSmile Dental" },
      { key: "City", label: "City", defaultValue: "Seattle" },
      { key: "Your Name", label: "Your Name", defaultValue: "Priya Patel" },
      { key: "Demo Link", label: "Interactive Demo Link", defaultValue: "https://brightsmile-ai-demo.vercel.app" },
    ],
    bodyTemplate: `Hello [Doctor Name],

Patients suffering from tooth pain after 6:00 PM usually don't wait for office hours—they search online and book whoever confirms an appointment first.

When a patient visits [Clinic Name]'s website at night, can they instantly schedule a consultation?

We built a HIPAA-ready AI Dental Receptionist for clinics in [City]. It answers questions about dental insurance, teeth whitening, emergency tooth extraction costs, and syncs directly with your practice management calendar.

You can try out a live interactive prototype custom built for [Clinic Name] here:
🔗 [Demo Link]

We offer a risk-free 14-day trial where you only pay if the AI books at least 3 new high-value patients for your practice.

Would you be open to testing this for [Clinic Name] this week?

Warmly,

[Your Name]
Founder, HealthBot AI Agency
Direct Tel: +1 (555) 234-5678 / WhatsApp: +91 9876543210`,
    tips: [
      "Highlight HIPAA compliance or privacy readiness when pitching healthcare and dental providers.",
      "A performance guarantee (e.g. pay only after 3 bookings) closes deals easily with doctors.",
    ],
  },
  {
    id: "template-real-estate-linkedin-dm",
    title: "Real Estate Agent Lead Qualifier LinkedIn DM / Email",
    category: "Real Estate",
    channel: "LinkedIn DM",
    targetAudience: "Realtors, Property Brokers, Luxury Real Estate Agencies",
    conversionStrategy: "Filters out unqualified tire-kickers and collects buyer budget/pre-approval status automatically.",
    placeholders: [
      { key: "Agent Name", label: "Agent Name", defaultValue: "Sarah Jenkins" },
      { key: "Brokerage", label: "Brokerage Firm", defaultValue: "Compass Real Estate" },
      { key: "City", label: "Market / City", defaultValue: "Miami" },
      { key: "Your Name", label: "Your Name", defaultValue: "Karan Verma" },
      { key: "Demo Link", label: "Demo Link", defaultValue: "https://loom.com/share/realtor_demo" },
    ],
    bodyTemplate: `Hi [Agent Name],

Saw your active luxury property listings in [City]! Congratulations on the recent closing at [Brokerage].

Quick question: how much time do you spend every week answering Zillow & website inquiries from buyers who turn out to be unqualified or aren't pre-approved for mortgages?

We created an AI Property Matchmaker Widget for realtors. When buyers land on your site, the AI asks 4 quick questions:
1. Desired Neighborhood & Move-in Timeline
2. Target Budget Range ($500k - $2M+)
3. Pre-approval Status
4. Schedule a VIP Showing

It notifies your phone immediately when a qualified 7-figure buyer completes the screening.

Here is a 45-second preview of how it screens buyer leads for [Brokerage]:
👉 [Demo Link]

Would you be interested in trying this on your active listings for 14 days?

Best,
[Your Name] | Founder at PropAI Agents`,
    tips: [
      "Realtors hate wasting time driving unqualified clients. Emphasize 'Pre-approval screening'.",
      "Mention specific local neighborhoods to prove you researched their market.",
    ],
  },
  {
    id: "template-ecommerce-shopify-email",
    title: "E-Commerce Shopify Cart Recovery & Product Support AI Bot",
    category: "E-Commerce & Shopify",
    channel: "Cold Email",
    subject: "Cutting [Brand Name]'s abandoned cart rate with 24/7 AI assistant",
    targetAudience: "Shopify Store Owners, D2C Apparel Brands, Supplement Companies",
    conversionStrategy: "Target 70% cart abandonment by answering sizing, shipping, and return policy questions instantly.",
    placeholders: [
      { key: "Founder Name", label: "Founder / Marketing Lead", defaultValue: "Alex" },
      { key: "Brand Name", label: "Store / Brand Name", defaultValue: "Luxe Athleisure" },
      { key: "Your Name", label: "Your Name", defaultValue: "Devansh Mehta" },
      { key: "Demo Link", label: "Widget Preview Link", defaultValue: "https://luxe-ai.vercel.app" },
    ],
    bodyTemplate: `Hey [Founder Name],

Love the product aesthetic at [Brand Name]! 

Did you know that over 68% of online shoppers abandon their cart simply because they have 1 unanswered question about sizing, delivery times, or return policies right before checkout?

Standard chatbots just give annoying canned menu options. We build Context-Aware Conversational AI Agents trained on [Brand Name]'s entire Shopify catalog.

When a customer asks "Will size Medium fit a 6ft frame?" or "When will this arrive in California?", the AI gives a human-like response and hands them a 10% discount code to finish checkout on the spot.

Here is an interactive preview tailored for [Brand Name]:
🛒 [Demo Link]

We charge a flat $250 setup + $49/mo retainer, with a 30-day money-back guarantee if it doesn't increase checkout conversion by at least 12%.

Worth a quick 5-minute chat this week?

Cheers,
[Your Name]
E-Com AI Developer`,
    tips: [
      "Shopify store owners care about CRO (Conversion Rate Optimization) and Cart Recovery.",
      "Offering a money-back guarantee makes taking a chance on a student dev frictionless.",
    ],
  },
  {
    id: "template-followup-second-touch",
    title: "High-Converting Follow-Up Cold Email (Day 3 & Day 7)",
    category: "Follow-Ups & Deposit",
    channel: "Cold Email",
    subject: "Re: Quick question about [Business Name]'s lead response time",
    targetAudience: "Unresponsive prospects who didn't open or reply to initial outreach",
    conversionStrategy: "Short, low-friction bumps that add a free value tip rather than sounding desperate.",
    placeholders: [
      { key: "Owner Name", label: "Owner Name", defaultValue: "Mr. Miller" },
      { key: "Business Name", label: "Business Name", defaultValue: "Apex Roofing Specialists" },
      { key: "Your Name", label: "Your Name", defaultValue: "Rahul Sharma" },
      { key: "Demo Link", label: "Demo Link", defaultValue: "https://loom.com/share/demo123" },
    ],
    bodyTemplate: `Hi [Owner Name],

I know you're super busy running [Business Name], so I'll keep this short!

I wanted to make sure my previous note didn't get buried. In case you missed it, I built a 60-second video showing how an automated AI Lead Bot can answer website inquiries for [Business Name] after hours and book appointments 24/7.

Here is the quick video again:
👉 [Demo Link]

If you're interested in testing it out completely free for 7 days with zero obligation, just reply "YES" to this email and I'll configure it for you within 24 hours.

Best,
[Your Name]`,
    tips: [
      "Over 60% of closed sales happen on the 2nd or 3rd follow-up email!",
      "Keep follow-up emails under 100 words with a super clear call to action ('reply YES').",
    ],
  },
  {
    id: "template-contract-proposal",
    title: "Standard $500 AI Agency Client Contract & Service Proposal",
    category: "Follow-Ups & Deposit",
    channel: "Proposal & Contract",
    targetAudience: "Closing clients who agreed verbally and need a written agreement before paying 50% deposit",
    conversionStrategy: "Protects both student developer and client with clear deliverables, 50/50 payment split, and scope limits.",
    placeholders: [
      { key: "Client Name", label: "Client Full Name", defaultValue: "Johnathan Miller" },
      { key: "Client Company", label: "Client Company Name", defaultValue: "Apex Roofing LLC" },
      { key: "Developer Name", label: "Your Name", defaultValue: "Rahul Sharma" },
      { key: "Agency Name", label: "Your Agency Name", defaultValue: "ApexAI Web Solutions" },
      { key: "Setup Fee USD", label: "Setup Fee ($)", defaultValue: "500" },
      { key: "Monthly Fee USD", label: "Monthly Retainer ($)", defaultValue: "99" },
      { key: "Date", label: "Agreement Date", defaultValue: "August 10, 2026" },
    ],
    bodyTemplate: `OFFICIAL SERVICE AGREEMENT & PROJECT PROPOSAL

Date: [Date]
Provider: [Developer Name] (Operating as [Agency Name])
Client: [Client Name], [Client Company]

------------------------------------------------------------------
1. SCOPE OF WORK
Provider agrees to design, configure, and deploy a custom AI Customer Assistant for [Client Company] consisting of:
  • Custom AI System Prompts trained on [Client Company]'s services, FAQs, and pricing.
  • Floating Website Widget embedded on [Client Company]'s website.
  • Google Calendar / Email Lead Notification Integration.
  • Sub-second response speed powered by Gemini 3.6 Flash / High-Speed Infrastructure.
  • 1 Round of prompt revisions post-launch.

2. INVESTMENT & PAYMENT TERMS
  • Initial Setup & Custom Training Fee: $[Setup Fee USD] USD
  • Payment Structure: 50% ($[Setup Fee USD] / 2) upfront deposit prior to work commencement; remaining 50% upon project delivery and live deployment.
  • Monthly Maintenance & Hosting Retainer: $[Monthly Fee USD] USD / month (covers hosting, ongoing prompt updates, and API bandwidth).

3. TIMELINE & DELIVERABLES
  • Initial Demo / Working Staging Link: Delivered within 48 hours of upfront deposit receipt.
  • Live Website Launch: Completed within 3 business days upon client approval.

4. INTELLECTUAL PROPERTY & DATA PRIVACY
  • [Client Company] retains full ownership of all custom business data and client lead lists collected by the bot.
  • All customer communications are processed securely through official server proxy endpoints.

ACCEPTED & AGREED BY:

Client Signature: _______________________ Date: ____________
Developer Signature ([Developer Name]): _______________________ Date: ____________`,
    tips: [
      "Always request a 50% upfront deposit before starting custom coding or prompt engineering.",
      "Send proposals via PDF or clean digital document link for professional presentation.",
    ],
  },
];
