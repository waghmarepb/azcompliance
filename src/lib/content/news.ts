export type NewsItem = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  type: "Product" | "Regulatory" | "Company";
  content: string[];
};

export const newsItems: NewsItem[] = [
  {
    slug: "comply360-platform-launch",
    title: "A-Z Compliance Launches COMPLY360 — Complete Compliance Platform",
    excerpt:
      "AZCS announces COMPLY360, a modular compliance platform covering chemical, carbon, minerals, and document compliance in one integrated suite.",
    date: "2026-05-01",
    type: "Product",
    content: [
      "A-Z Compliance Services (AZCS) today announced the launch of COMPLY360, a modular compliance platform designed to simplify product regulatory compliance for manufacturers across all supply chain tiers.",
      "COMPLY360 comprises four integrated modules: CRA360 for chemical regulatory analysis, CBAM360 for carbon border adjustment compliance, MDD360 for minerals due diligence, and DOC360 for intelligent document processing. Each module is available individually or as part of the COMPLY360 suite.",
      "Every module offers Starter and Professional tiers, with flexible monthly or annual billing. Enterprise plans with custom integrations are available on request.",
      "Existing AZCS customers will receive guided migration support to COMPLY360, with data from legacy compliance programs transferred automatically where applicable.",
      "For more information or to request a demo, contact support@a-z-compliance.com or visit a-z-compliance.com/plans.",
    ],
  },
  {
    slug: "eu-battery-regulation-cra360-update",
    title: "CRA360 Updated for EU Battery Regulation Requirements",
    excerpt:
      "Latest CRA360 release adds full EU Battery Regulation module with substance restriction screening and supplier data workflows.",
    date: "2026-04-08",
    type: "Regulatory",
    content: [
      "AZCS has released a major update to CRA360 incorporating full support for the EU Battery Regulation, including substance restriction screening, carbon footprint declaration workflows, and due diligence documentation requirements.",
      "The update is available to all CRA360 Basic and Pro subscribers at no additional charge, consistent with AZCS's commitment to include regulatory updates in all plan tiers.",
      "Key new capabilities include automated screening against battery-specific substance restrictions, supplier portal templates for battery due diligence data collection, and audit-ready reporting aligned with EU Battery Regulation Annex requirements.",
      "Customers on CRA360 Basic can access the EU Battery Regulation module immediately. Pro subscribers additionally receive priority onboarding support for battery supply chain configuration.",
    ],
  },
  {
    slug: "cbam-transitional-reporting-deadline",
    title: "CBAM Q1 2026 Reporting Deadline Approaching — CBAM360 Ready",
    excerpt:
      "Importers must submit Q1 2026 CBAM quarterly reports by 30 April. CBAM360 generates EU-format declarations ready for Registry submission.",
    date: "2026-04-01",
    type: "Regulatory",
    content: [
      "EU importers of CBAM-covered goods must submit their Q1 2026 quarterly reports to the EU CBAM Registry by 30 April 2026. AZCS reminds importers that incomplete or late submissions may result in penalties during the transitional reporting phase.",
      "CBAM360 Pro generates EU-format quarterly declarations directly from your import data and supplier emissions records, reducing preparation time from weeks to days.",
      "Importers who have not yet mapped their in-scope goods are encouraged to contact AZCS for a free CBAM scope determination session. CBAM360 Basic supports up to 3 CBAM sectors with default emissions calculation — sufficient for many first-time reporters.",
      "AZCS compliance specialists are available for dedicated onboarding sessions to configure CBAM360 for your specific import portfolio before the deadline.",
    ],
  },
  {
    slug: "azcs-manila-office-expansion",
    title: "AZCS Expands Operations with New Manila Office",
    excerpt:
      "A-Z Compliance Services opens a new office in Manila, Philippines, strengthening APAC support for COMPLY360 customers.",
    date: "2026-03-15",
    type: "Company",
    content: [
      "A-Z Compliance Services has officially opened its Manila office, joining existing locations in Edmonton (Canada), Chennai (India), and Amsterdam (Netherlands).",
      "The Manila office will serve as AZCS's APAC hub for COMPLY360 customer support, onboarding, and compliance advisory services. The expansion reflects growing demand for product compliance solutions across Southeast Asian manufacturing supply chains.",
      "Customers in the APAC region will benefit from local timezone support, regional regulatory expertise, and dedicated onboarding resources for COMPLY360 deployment.",
      "For APAC enquiries, contact support@a-z-compliance.com or call +91-9561686271.",
    ],
  },
  {
    slug: "doc360-30-language-support",
    title: "DOC360 Pro Now Supports 30+ Languages for Document Extraction",
    excerpt:
      "DOC360 Pro expands language coverage to 30+ languages, enabling global supplier document processing at scale.",
    date: "2026-02-20",
    type: "Product",
    content: [
      "AZCS has expanded DOC360 Pro's language support to 30+ languages, enabling compliance teams to process supplier documents from global supply chains without manual translation.",
      "The update includes improved AI confidence scoring for non-Latin scripts and enhanced human-in-the-loop review workflows for low-confidence extractions in complex document formats.",
      "DOC360 Basic subscribers retain 10-language support. Pro subscribers receive the full 30+ language library automatically as part of their plan.",
      "Extracted data continues to auto-sync to CRA360, CBAM360, and MDD360, maintaining the integrated data flow that defines the COMPLY360 platform.",
    ],
  },
];

export function getNewsItem(slug: string) {
  return newsItems.find((n) => n.slug === slug);
}

export function getAllNewsSlugs() {
  return newsItems.map((n) => n.slug);
}
