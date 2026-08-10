export type Currency = "INR" | "USD";

export interface AIModelInfo {
  id: string;
  name: string;
  provider: string;
  inputCostPer1M: number; // in USD
  outputCostPer1M: number; // in USD
  speed: "Ultra Fast" | "Fast" | "Moderate" | "Thorough";
  bestFor: string;
  resalePotential: "High Margin" | "Volume Standard" | "Premium High-Ticket" | "Ultra Budget";
  clientPitchAngle: string;
  typicalClientCharge: {
    inr: string;
    usd: string;
  };
  recommendedForMinors: boolean;
  notes: string;
}

export interface FreelanceService {
  id: string;
  title: string;
  targetClient: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedTime: string; // e.g. "3-5 days"
  typicalPriceINR: number;
  typicalPriceUSD: number;
  monthlyRetainerINR: number;
  monthlyRetainerUSD: number;
  description: string;
  techStack: string[];
  keyFeatures: string[];
  deliverables: string[];
}

export interface RoadmapStep {
  stepNumber: number;
  title: string;
  shortDesc: string;
  timeframe: string;
  category: "Legal & Money" | "Tech Stack" | "Services" | "Outreach" | "Scaling";
  details: string[];
  proTips: string[];
  actionItems: { text: string; completed?: boolean }[];
  indianContext: string;
}

export interface PitchResult {
  clientPainPoints: string[];
  proposedSolution: {
    headline: string;
    description: string;
  };
  featureScope: string[];
  recommendedPricing: {
    upfrontFee: string;
    monthlyRetainer: string;
    deliveryTime: string;
  };
  coldEmailScript: string;
  whatsappScript: string;
  objectionHandling: Array<{ objection: string; response: string }>;
  aiModelToSell: string;
}
