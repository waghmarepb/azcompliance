export const siteConfig = {
  name: "A-Z Compliance",
  productName: "COMPLY360",
  tagline: "Complete Compliance 360",
  motto:
    "We are on a mission to simplify product regulatory compliance for every supply chain tier.",
  description:
    "COMPLY360 is our complete compliance platform — choose individual modules or the full suite. Chemical, carbon, minerals, and document compliance in one place.",
  email: "support@a-z-compliance.com",
  phone: "+91-9561686271",
  locations: [
    "Edmonton, Canada",
    "Chennai, India",
    "Amsterdam, Netherlands",
    "Manila, Philippines",
  ],
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Product",
    href: "/product",
    children: [
      { label: "CRA360 — Chemical", href: "/product/cra360" },
      { label: "CBAM360 — Carbon", href: "/product/cbam360" },
      { label: "MDD360 — Minerals", href: "/product/mdd360" },
      { label: "DOC360 — Documents", href: "/product/doc360" },
      { label: "COMPLY360 Suite", href: "/product/comply360" },
    ],
  },
  { label: "Plans", href: "/plans" },
  { label: "Blog", href: "/blog" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export type PlanTier = {
  id: string;
  tier: "starter" | "professional";
  tierLabel: string;
  name: string;
  description: string;
  pricingNote: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
};

export type Comply360Module = {
  id: string;
  shortName: string;
  fullName: string;
  tagline: string;
  description: string;
  icon: "FlaskConical" | "Globe" | "Gem" | "FileCheck";
  tiers: PlanTier[];
};

export const comply360Modules: Comply360Module[] = [
  {
    id: "cra360",
    shortName: "CRA360",
    fullName: "Chemical Regulatory Analysis 360",
    tagline: "Every Substance. Every Regulation. Zero Gaps.",
    description:
      "Manage chemical substance records, screen against global regulatory lists, and maintain REACH, RoHS, IMDS, and EU Battery Regulation compliance.",
    icon: "FlaskConical",
    tiers: [
      {
        id: "cra360-starter",
        tier: "starter",
        tierLabel: "Starter",
        name: "CRA360 Basic",
        description:
          "For small compliance teams getting started with chemical substance management and regulatory screening.",
        pricingNote: "Tailored to your team size & needs",
        features: [
          "Up to 500 substance records",
          "20 regulatory list screening",
          "Basic REACH & RoHS coverage",
          "Compliance status dashboard",
          "Email support",
          "IMDS workflow",
          "Supplier portal",
          "EU Battery Regulation module",
        ],
        cta: "Get in Touch",
      },
      {
        id: "cra360-pro",
        tier: "professional",
        tierLabel: "Professional",
        name: "CRA360 Pro",
        description:
          "For compliance teams managing multi-tier supply chains across REACH, RoHS, IMDS, and EU Battery Regulation.",
        pricingNote: "Custom quote for your organisation",
        highlighted: true,
        features: [
          "Unlimited substance records",
          "80+ regulatory list screening",
          "Full REACH, RoHS, IMDS, EPR",
          "IMDS workflow & submission",
          "Supplier engagement portal",
          "EU Battery Regulation module",
          "Audit-ready reporting",
          "Priority support",
        ],
        cta: "Get a Quote",
      },
    ],
  },
  {
    id: "cbam360",
    shortName: "CBAM360",
    fullName: "Carbon Border Adjustment Mechanism 360",
    tagline: "Calculate. Declare. Comply.",
    description:
      "Identify in-scope goods, calculate emissions, collect supplier data, and prepare EU-format CBAM quarterly declarations.",
    icon: "Globe",
    tiers: [
      {
        id: "cbam360-starter",
        tier: "starter",
        tierLabel: "Starter",
        name: "CBAM360 Basic",
        description:
          "For importers beginning their CBAM journey — in-scope goods identification and default emissions values.",
        pricingNote: "Tailored to your import volume",
        features: [
          "Up to 3 CBAM sectors",
          "Default emissions calculation",
          "In-scope goods identifier",
          "Basic quarterly report",
          "Email support",
          "Supplier data portal",
          "Certificate registry",
          "Actual emissions workflow",
        ],
        cta: "Get in Touch",
      },
      {
        id: "cbam360-pro",
        tier: "professional",
        tierLabel: "Professional",
        name: "CBAM360 Pro",
        description:
          "Full end-to-end CBAM — actual emissions, supplier data collection, certificate management, and EU Registry submission.",
        pricingNote: "Custom quote for your organisation",
        highlighted: true,
        features: [
          "All 6 CBAM sectors",
          "Actual & default emissions calc.",
          "Supplier data collection portal",
          "Certificate registry & tracking",
          "EU-format quarterly declarations",
          "Compliance risk dashboard",
          "Full audit trail",
          "Priority support",
        ],
        cta: "Get a Quote",
      },
    ],
  },
  {
    id: "mdd360",
    shortName: "MDD360",
    fullName: "Minerals Due Diligence 360",
    tagline: "Know Your Minerals. Prove Your Due Diligence.",
    description:
      "Automate CMRT and EMRT collection, verify smelters, and document OECD 5-step due diligence for conflict minerals compliance.",
    icon: "Gem",
    tiers: [
      {
        id: "mdd360-starter",
        tier: "starter",
        tierLabel: "Starter",
        name: "MDD360 Basic",
        description:
          "For manufacturers beginning conflict minerals compliance — CMRT collection and basic smelter tracking.",
        pricingNote: "Tailored to your supplier count",
        features: [
          "CMRT collection & tracking",
          "Up to 50 suppliers",
          "Basic smelter list verification",
          "Annual due diligence report",
          "Email support",
          "EMRT workflow",
          "OECD 5-step documentation",
          "Risk flag & escalation engine",
        ],
        cta: "Get in Touch",
      },
      {
        id: "mdd360-pro",
        tier: "professional",
        tierLabel: "Professional",
        name: "MDD360 Pro",
        description:
          "Full minerals due diligence — CMRT, EMRT, OECD 5-step, EU Conflict Minerals Regulation, and smelter traceability.",
        pricingNote: "Custom quote for your organisation",
        highlighted: true,
        features: [
          "CMRT & EMRT automation",
          "Unlimited suppliers",
          "Full smelter traceability",
          "OECD 5-step documentation",
          "EU Conflict Minerals Regulation",
          "Risk flag & escalation engine",
          "Audit-ready due diligence report",
          "Priority support",
        ],
        cta: "Get a Quote",
      },
    ],
  },
  {
    id: "doc360",
    shortName: "DOC360",
    fullName: "Document Compliance Intelligence 360",
    tagline: "Documents In. Compliance Data Out.",
    description:
      "Extract compliance data from SDS, CoC, CMRT, and test reports — with AI-powered processing and sync to all 360 modules.",
    icon: "FileCheck",
    tiers: [
      {
        id: "doc360-starter",
        tier: "starter",
        tierLabel: "Starter",
        name: "DOC360 Basic",
        description:
          "For teams processing moderate document volumes — SDS and CoC extraction with manual review workflows.",
        pricingNote: "Tailored to your document volume",
        features: [
          "Up to 500 docs / month",
          "SDS & CoC extraction",
          "10 language support",
          "Manual review queue",
          "Email support",
          "Batch processing",
          "Auto-sync to 360 modules",
          "CMRT form extraction",
        ],
        cta: "Get in Touch",
      },
      {
        id: "doc360-pro",
        tier: "professional",
        tierLabel: "Professional",
        name: "DOC360 Pro",
        description:
          "High-volume batch processing with full platform integration, 30+ languages, and AI-powered confidence scoring.",
        pricingNote: "Custom quote for your organisation",
        highlighted: true,
        features: [
          "Unlimited documents / month",
          "SDS, CoC, CMRT, test reports",
          "30+ language support",
          "AI confidence scoring",
          "Batch processing at scale",
          "Auto-sync to all 360 modules",
          "Human-in-the-loop review",
          "Priority support",
        ],
        cta: "Get a Quote",
      },
    ],
  },
];

export type SuitePlan = {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  includes: string[];
  pricingNote: string;
  bestValue?: boolean;
  highlighted?: boolean;
  cta: string;
};

export const suitePlans: SuitePlan[] = [
  {
    id: "suite-basic",
    name: "COMPLY360 Basic",
    subtitle: "Suite Starter",
    description:
      "All four Basic modules bundled — ideal for compliance teams beginning their multi-framework journey. One platform, four compliance pillars.",
    includes: ["CRA360 Basic", "CBAM360 Basic", "MDD360 Basic", "DOC360 Basic"],
    pricingNote: "Bundle pricing available on request",
    cta: "Get in Touch",
  },
  {
    id: "suite-pro",
    name: "COMPLY360 Pro",
    subtitle: "Suite Professional",
    description:
      "The complete compliance platform — all four Pro modules with full integration, shared supplier portal, unified reporting, and maximum discount.",
    includes: ["CRA360 Pro", "CBAM360 Pro", "MDD360 Pro", "DOC360 Pro"],
    pricingNote: "Best bundle discount on request",
    bestValue: true,
    highlighted: true,
    cta: "Get a Quote",
  },
];

export const plansFaq = [
  {
    question: "Can I start with one module and add more later?",
    answer:
      "Yes. Every module is available individually and can be upgraded to the full COMPLY360 suite at any time. Your data migrates automatically between plans.",
  },
  {
    question: "Do you offer monthly and annual billing?",
    answer:
      "Yes, both options are available. Annual billing comes with additional savings. Contact our team for a full breakdown of billing options for your chosen plan.",
  },
  {
    question: "Are regulatory updates included in the plan?",
    answer:
      "Yes. All plans include regular updates to regulatory lists — ECHA, RoHS annexes, CMRT templates, and CBAM methodology — at no extra charge.",
  },
  {
    question: "Do you offer enterprise or custom plans?",
    answer:
      "Yes. For large enterprises with specific integration, volume, or multi-site requirements, contact our team for a tailored COMPLY360 Enterprise quote.",
  },
  {
    question: "Is onboarding support included?",
    answer:
      "All plans include guided onboarding. Professional plans include a dedicated session with a compliance specialist to configure the platform for your supply chain.",
  },
  {
    question: "How do I get a pricing quote?",
    answer:
      "Click any \"Get a Quote\" or \"Get in Touch\" button to reach our team. We'll respond within one business day with a personalised quote based on your modules and team size.",
  },
];

/** @deprecated Use comply360Modules — kept for backward compatibility in previews */
export const services = comply360Modules.map((m) => ({
  id: m.id,
  title: m.shortName,
  fullTitle: m.fullName,
  description: m.description,
  tagline: m.tagline,
  icon: m.icon,
}));

export const processSteps = [
  {
    step: "01",
    title: "Scope Determination",
    description:
      "Precise scope methodology with clearly defined, acceptable, and deliverable scopes for your products.",
  },
  {
    step: "02",
    title: "Gap Analysis",
    description:
      "Accurate gap analysis from AZCS experts to identify exactly where you stand against requirements.",
  },
  {
    step: "03",
    title: "Pilot Run",
    description:
      "Dynamic pilot execution aligned to your scope and gap analysis — test before you scale.",
  },
  {
    step: "04",
    title: "Results",
    description:
      "Brainstorming result analysis reports that turn complex compliance into clear, actionable outcomes.",
  },
];

export const whyChooseUs = [
  {
    title: "20+ Years Compliance Expertise",
    description:
      "A seasoned team trusted by customers worldwide to manage product quality and regulatory compliance.",
    icon: "Award",
  },
  {
    title: "15+ Years Metallurgical Experts",
    description:
      "Grade analysis expertise that helps you avoid irrelevant material testing and save significant costs.",
    icon: "Gem",
  },
  {
    title: "World-Class Lab Partnerships",
    description:
      "Collaborations with leading laboratories for compliance testing and grade analysis at reduced cost.",
    icon: "Building2",
  },
  {
    title: "Supplier Engagement Program",
    description:
      "Solution-oriented supplier engagement with IDP automation to reduce document processing overhead.",
    icon: "Users",
  },
  {
    title: "Modular COMPLY360 Plans",
    description:
      "Buy only what you need — start with one module or deploy the full suite with flexible billing options.",
    icon: "Layers",
  },
  {
    title: "End-to-End Simplification",
    description:
      "We simplify every step from scope definition through final result analysis for comprehensive support.",
    icon: "Sparkles",
  },
];

export const stats = [
  { value: "12+", label: "Happy Customers" },
  { value: "63+", label: "Projects Completed" },
  { value: "270+", label: "Expert Advisors" },
  { value: "3.5M+", label: "Documents Processed" },
];

export const platformFeatures = [
  {
    title: "Unified Compliance Dashboard",
    description:
      "Single view of compliance status across chemical, carbon, minerals, and document workflows.",
  },
  {
    title: "Shared Supplier Portal",
    description:
      "One portal for suppliers to submit declarations, emissions data, CMRTs, and documents.",
  },
  {
    title: "Cross-Module Data Sync",
    description:
      "DOC360 extractions auto-populate CRA360, CBAM360, and MDD360 — zero duplicate entry.",
  },
  {
    title: "Audit-Ready Reporting",
    description:
      "Export compliance evidence and status reports formatted for audits and customer requests.",
  },
  {
    title: "Regulatory Update Engine",
    description:
      "Automatic updates to ECHA lists, RoHS annexes, CMRT templates, and CBAM methodology.",
  },
  {
    title: "Role-Based Access",
    description:
      "Control who sees what — compliance teams, suppliers, and auditors each get the right view.",
  },
];

export const suiteIntegrationFlow = [
  {
    step: "01",
    title: "Documents In",
    description: "DOC360 ingests SDS, CoC, CMRT, and test reports from suppliers.",
  },
  {
    step: "02",
    title: "Data Structured",
    description: "AI extraction populates substance, emissions, and minerals records.",
  },
  {
    step: "03",
    title: "Compliance Screened",
    description: "CRA360, CBAM360, and MDD360 screen against applicable regulations.",
  },
  {
    step: "04",
    title: "Results Out",
    description: "Unified dashboard, audit reports, and regulatory submissions ready.",
  },
];

export const tierComparisonRows = [
  { label: "Guided onboarding", starter: true, professional: true },
  { label: "Regulatory list updates", starter: true, professional: true },
  { label: "Email support", starter: true, professional: true },
  { label: "Supplier portal", starter: true, professional: true },
  { label: "Dedicated compliance specialist session", starter: false, professional: true },
  { label: "Priority support", starter: false, professional: true },
  { label: "Audit-ready reporting", starter: false, professional: true },
  { label: "Unlimited scale (records, suppliers, documents)", starter: false, professional: true },
];
