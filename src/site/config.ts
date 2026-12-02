export interface BlueprintTrack {
  id: "starter" | "pro" | "elite";
  badge: string;
  name: string;
  price: string;
  subPrice: string;
  tagline: string;
  features: string[];
  highlighted?: boolean;
  whatsappMessage: string;
}

export interface ScrollPopupNote {
  id: string;
  chapter: string;
  title: string;
  body: string;
  minProgress: number;
  maxProgress: number;
  accent: "gold" | "emerald" | "cyan" | "deriv";
}

export const BURMONTE_CONFIG = {
  brandName: "BURMONTE Blueprint Academy",
  shortName: "BURMONTE",
  location: "Kingston, Jamaica",
  derivAffiliateUrl:
    "https://track.deriv.com/_qbEpCPW1Ii_xidYl18iLj2Nd7ZgqdRLk/1/",
  whatsappNumber: "18768090451",
  whatsappDefaultMessage:
    "Hi BURMONTE, I just visited the website and want to learn more about Deriv and Blueprint Academy.",
  contactEmail: "hello@burmonte.com",
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? BURMONTE_CONFIG.whatsappDefaultMessage;
  return `https://wa.me/${BURMONTE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const BLUEPRINT_TRACKS: BlueprintTrack[] = [
  {
    id: "starter",
    badge: "TRACK 01 · FOUNDATION",
    name: "Blueprint Starter",
    price: "Self-Paced",
    subPrice: "Deriv Platform Mastery",
    tagline:
      "Build a rock-solid foundation in market structure, Deriv navigation, and demo-to-live readiness at your own pace.",
    features: [
      "Complete Deriv Trader & Deriv MT5 setup walkthrough",
      "Core price action, liquidity zones & session timing",
      "Structured risk-per-trade & capital preservation rules",
      "Demo account practice checklist & study journal template",
    ],
    whatsappMessage:
      "Hi BURMONTE, I want to learn more about Blueprint Starter and get my Deriv account set up.",
  },
  {
    id: "pro",
    badge: "TRACK 02 · MOST POPULAR",
    name: "Blueprint Pro",
    price: "USD 350",
    subPrice: "Guided Execution & Community",
    tagline:
      "Step from theory into disciplined execution with structured setups, community accountability, and guided strategy breakdowns.",
    features: [
      "Everything in Blueprint Starter + full execution playbook",
      "Guided strategy breakdowns across Deriv Forex & Synthetics",
      "Private Blueprint Academy trader community access",
      "Weekly market structure reviews & execution Q&A",
    ],
    highlighted: true,
    whatsappMessage:
      "Hi BURMONTE, I'm interested in Blueprint Pro (USD 350) and setting up my Deriv account.",
  },
  {
    id: "elite",
    badge: "TRACK 03 · 1-ON-1 MENTORSHIP",
    name: "Blueprint Elite",
    price: "JMD 90,000",
    subPrice: "~USD 560 · Direct Mentorship",
    tagline:
      "High-touch 1-on-1 coaching built around your schedule, your live charts, and a personalized roadmap to consistency.",
    features: [
      "Direct 1-on-1 coaching with BURMONTE Blueprint mentors",
      "Live trading execution sessions & real-time chart breakdowns",
      "Individual account audits & personal trade journal reviews",
      "Customized risk scaling & performance improvement plan",
    ],
    whatsappMessage:
      "Hi BURMONTE, I want to apply for Blueprint Elite (JMD 90,000 / ~USD 560) 1-on-1 mentorship.",
  },
];

export const SCROLL_POPUPS: ScrollPopupNote[] = [
  {
    id: "chaos-to-clarity",
    chapter: "01 · MARKET TERRAIN",
    title: "Volatility Without a Plan Is Just Noise",
    body: "Watch the 3D terrain shift as you scroll—from scattered beginner noise into disciplined golden channels.",
    minProgress: 0.08,
    maxProgress: 0.27,
    accent: "deriv",
  },
  {
    id: "broker-foundation",
    chapter: "02 · DERIV INFRASTRUCTURE",
    title: "24/7 Markets Built for Structured Practice",
    body: "Connect Deriv MT5, Deriv Trader & Synthetic Indices with seamless demo-to-live progression.",
    minProgress: 0.3,
    maxProgress: 0.5,
    accent: "cyan",
  },
  {
    id: "discipline-edge",
    chapter: "03 · BLUEPRINT EDGE",
    title: "Risk Control Before Entry",
    body: "With consistency and discipline, you may earn profit—structure turns uncertainty into repeatable process.",
    minProgress: 0.53,
    maxProgress: 0.74,
    accent: "gold",
  },
  {
    id: "mentorship-ready",
    chapter: "04 · YOUR NEXT MOVE",
    title: "Ready to Put In the Work?",
    body: "Open your Deriv account or message our Kingston concierge on WhatsApp to choose your Blueprint track.",
    minProgress: 0.77,
    maxProgress: 0.96,
    accent: "emerald",
  },
];
