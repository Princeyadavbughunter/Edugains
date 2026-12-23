export interface ServiceItem {
  id: string;
  title: string;
  icon: string;
  lead: string;
  body: string[];
}

export interface JourneyStat {
  value: string;
  lines: string[];
}

export interface JourneyMilestone {
  year: string;
  description: string;
  highlighted?: boolean;
  offsetRight?: boolean;
}

export interface CaseStudyItem {
  id: string;
  topic: string;
  category: string;
  title: string;
  summary: string;
  details: string[];
}

export const HERO_PILLARS = [
  {
    title: "Independent Advice",
    icon: "/assets/icon-advice.png",
  },
  {
    title: "Institutional Discipline",
    icon: "/assets/icon-discipline.png",
  },
  {
    title: "Long-Term Perspective",
    icon: "/assets/icon-vision.png",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "currency-risk",
    title: "Currency Risk Advisory & Hedging Solutions",
    icon: "/assets/icon-risk.png",
    lead: "Expertise in capturing favourable intraday levels",
    body: [
      "When & how much to hedge, what instrument, what tenor –and executed on your behalf. End-to-end execution and continuous monitoring until maturity.",
    ],
  },
  {
    id: "trade-finance",
    title: "Trade Finance & Working Capital Solutions",
    icon: "/assets/icon-chart.png",
    lead: "Structuring cost-efficient cross-border trade liquidity",
    body: [
      "Optimize Buyers Credit, Suppliers Credit, Letters of Credit, and export/import financing structures across 20+ banking partners with benchmarked pricing.",
    ],
  },
  {
    id: "fema-compliance",
    title: "FEMA & Regulatory Compliance Advisory",
    icon: "/assets/icon-regulatory.png",
    lead: "Seamless regulatory governance for global operations",
    body: [
      "End-to-end support for EDPMS/IDPMS reconciliation, ODI/FDI structuring, RBI filings, and FEMA compliance audits without operational bottlenecks.",
    ],
  },
  {
    id: "banking-debt",
    title: "Banking & Debt Advisory Services",
    icon: "/assets/icon-bank.png",
    lead: "Direct access to 20+ bank treasuries for optimal terms",
    body: [
      "Credit limit enhancement, interest rate negotiation, debt syndication, and treasury spread benchmarking tailored to your enterprise balance sheet.",
    ],
  },
  {
    id: "wealth-oversight",
    title: "Wealth Oversight",
    icon: "/assets/icon-wealth.png",
    lead: "Preserving and compounding promoter family capital",
    body: [
      "Conflict-free, institutional-grade portfolio oversight, asset allocation, and liquidity planning aligned with your business risk cycle.",
    ],
  },
];

export const JOURNEY_STATS: JourneyStat[] = [
  {
    value: "10+",
    lines: ["Years of Proven", "Banking Treasury Expertise"],
  },
  {
    value: "800+",
    lines: ["Clients Served", "Across India"],
  },
  {
    value: "20+",
    lines: ["Bank Treasuries Accessed", "Directly"],
  },
  {
    value: "$10bn",
    lines: ["Transactions", "Processed annually"],
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    year: "2011",
    description:
      "Founded with a strong focus on FX advisory and currency risk management",
    offsetRight: false,
  },
  {
    year: "2015",
    description: "Came up with FEMA & Banking expertise",
    highlighted: true,
    offsetRight: true,
  },
  {
    year: "2019",
    description: "Launched software to manage forex exposures",
    offsetRight: false,
  },
  {
    year: "2024",
    description: "One stop solution for IDPMS/ EDPMS",
    offsetRight: true,
  },
  {
    year: "2025",
    description:
      "Launched integrated system for clients to manage logistics; banking; forex and compliance",
    offsetRight: false,
  },
  {
    year: "Present",
    description: "Association with MNCs increased largely",
    offsetRight: true,
  },
];

export const CASE_STUDY_FILTERS = [
  "All",
  "Finance",
  "Forex",
  "Trade Finance",
  "FEMA",
  "Wealth",
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "case-1",
    topic: "Topic 1",
    category: "Finance",
    title: "Protecting Margins Amid Currency Volatility",
    summary:
      "How a research-led hedging strategy helped a corporate client stabilise cash flows and reduce FX risk during volatile market conditions",
    details: [
      "A mid-market manufacturing exporter faced sharp quarterly margin swings due to unhedged USD/INR receivables and reactive bank conversions.",
      "Edugains implemented a dynamic layered hedging framework combining forward contracts and option collars, capturing favourable intraday levels and cutting FX slippage by over 38%.",
    ],
  },
  {
    id: "case-2",
    topic: "Topic 2",
    category: "Forex",
    title: "Protecting Margins Amid Currency Volatility",
    summary:
      "How a research-led hedging strategy helped a corporate client stabilise cash flows and reduce FX risk during volatile market conditions",
    details: [
      "Through continuous exposure tracking and pre-defined stop-loss/take-profit triggers, the treasury team gained predictable cash-flow visibility across 12-month order books.",
    ],
  },
  {
    id: "case-3",
    topic: "Topic 3",
    category: "Trade Finance",
    title: "Protecting Margins Amid Currency Volatility",
    summary:
      "How a research-led hedging strategy helped a corporate client stabilise cash flows and reduce FX risk during volatile market conditions",
    details: [
      "By benchmarking trade credit spreads across multiple bank treasuries, Edugains reduced working capital borrowing costs while aligning maturity tenors with shipment cycles.",
    ],
  },
  {
    id: "case-4",
    topic: "Topic 4",
    category: "FEMA",
    title: "Protecting Margins Amid Currency Volatility",
    summary:
      "How a research-led hedging strategy helped a corporate client stabilise cash flows and reduce FX risk during volatile market conditions",
    details: [
      "Integrated EDPMS/IDPMS monitoring cleared legacy pending entries and established an automated compliance workflow across all AD Category-I banking relationships.",
    ],
  },
];
