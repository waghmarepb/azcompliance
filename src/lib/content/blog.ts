export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "simplify-reach-compliance-with-cra360",
    title: "How CRA360 Simplifies REACH Compliance for Growing Manufacturers",
    excerpt:
      "Managing REACH obligations doesn't have to mean spreadsheets and manual screening. See how CRA360 automates substance tracking from day one.",
    category: "Chemical Compliance",
    date: "2026-04-15",
    readTime: "5 min read",
    author: "AZCS Compliance Team",
    content: [
      "REACH compliance has long been one of the most resource-intensive obligations for manufacturers selling into the European market. Between SVHC candidate list updates, SCIP notifications, and supplier declaration management, compliance teams often spend more time on data administration than on actual risk assessment.",
      "CRA360 addresses this by centralising all substance data in one platform. Your BOMs, SDS extracts, and supplier declarations feed into a unified registry that automatically screens against the latest ECHA lists — so you're never working from outdated data.",
      "For MSMEs just beginning their REACH journey, CRA360 Basic provides up to 500 substance records with 20 regulatory list screenings — enough to cover a focused product portfolio without enterprise overhead. As your product range grows, upgrading to CRA360 Pro unlocks unlimited records and 80+ list screenings.",
      "The supplier portal is where CRA360 truly saves time. Instead of chasing declarations via email, suppliers log in, upload their CoCs and SDS, and data flows directly into your compliance dashboard. Combined with DOC360 for automated document extraction, the manual overhead drops dramatically.",
      "If you're evaluating your REACH compliance approach for 2026, start with a scope determination session with our team. We'll map your products to applicable obligations and recommend the right CRA360 tier for your organisation.",
    ],
  },
  {
    slug: "cbam-quarterly-reporting-guide",
    title: "CBAM Quarterly Reporting: What Importers Need to Know in 2026",
    excerpt:
      "The CBAM transitional period is evolving. Here's a practical guide to preparing your first — or next — quarterly declaration.",
    category: "Carbon Compliance",
    date: "2026-03-28",
    readTime: "7 min read",
    author: "AZCS Compliance Team",
    content: [
      "The Carbon Border Adjustment Mechanism (CBAM) requires EU importers to report embedded emissions in certain goods — cement, iron and steel, aluminium, fertilisers, electricity, and hydrogen. During the transitional phase, reporting obligations apply even before full financial adjustments take effect.",
      "The most common challenge importers face is identifying which goods are in scope. CN code classification is the starting point, and misclassification can lead to incomplete reporting or unnecessary data collection. CBAM360's in-scope goods identifier automates this step against the six CBAM product categories.",
      "For emissions calculation, importers can use default values published by the European Commission or collect actual emissions data from non-EU producers. Default values are simpler but often less favourable; actual data requires supplier engagement but can significantly reduce reported emissions.",
      "CBAM360 Basic supports up to 3 sectors with default emissions calculation — ideal for importers with a focused product range. CBAM360 Pro covers all 6 sectors with full supplier data collection, certificate registry, and EU-format quarterly declarations ready for Registry submission.",
      "Quarterly deadlines don't wait. If you're an importer and haven't yet mapped your CBAM obligations, contact our team for a free consultation — we'll identify your in-scope goods and recommend a CBAM360 plan tailored to your import volume.",
    ],
  },
  {
    slug: "conflict-minerals-cmrt-best-practices",
    title: "Conflict Minerals CMRT Collection: Best Practices for OEM Supply Chains",
    excerpt:
      "Collecting accurate CMRTs from hundreds of suppliers is a perennial challenge. MDD360 automates the workflow — here are the practices that make it work.",
    category: "Minerals Due Diligence",
    date: "2026-02-10",
    readTime: "6 min read",
    author: "AZCS Compliance Team",
    content: [
      "Every year, OEMs and their tier suppliers face the same conflict minerals reporting cycle: send CMRT requests, chase non-responders, consolidate incomplete responses, verify smelters, and produce a due diligence report — all before the filing deadline.",
      "The root cause of inefficiency is fragmentation. CMRTs arrive by email in inconsistent formats, smelter IDs aren't validated against RMI lists, and there's no single view of supplier response status. MDD360 solves this with a structured supplier portal and automated CMRT validation.",
      "Best practice #1: Start early. Launch your CMRT collection campaign in Q3, not Q4. MDD360's supplier engagement workflows include automated reminders and escalation for non-responders.",
      "Best practice #2: Validate smelters automatically. MDD360 cross-references declared smelters against the latest RMI conformant smelter list, flagging non-conformant or unknown smelters for review before you consolidate.",
      "Best practice #3: Document the OECD 5-step process as you go. Don't treat due diligence documentation as a year-end exercise. MDD360 structures each OECD step with evidence collection throughout the reporting cycle.",
      "For manufacturers with up to 50 suppliers, MDD360 Basic provides a structured starting point. For OEM-scale supply chains, MDD360 Pro offers unlimited suppliers with full CMRT and EMRT automation.",
    ],
  },
  {
    slug: "doc360-ai-document-processing",
    title: "From Paper to Platform: How DOC360 Transforms Compliance Document Workflows",
    excerpt:
      "Manual document processing is the hidden cost of compliance programs. DOC360 uses AI extraction to turn documents into structured data automatically.",
    category: "Document Intelligence",
    date: "2026-01-22",
    readTime: "4 min read",
    author: "AZCS Compliance Team",
    content: [
      "Compliance teams process thousands of documents annually — SDS, Certificates of Conformance, test reports, CMRT forms — often manually reviewing each one and re-keying data into spreadsheets or compliance systems. This overhead scales linearly with supplier count and product complexity.",
      "DOC360 applies AI-powered extraction to compliance documents, pulling structured data from unstructured PDFs and scans. SDS documents yield substance compositions; CoCs yield compliance declarations; CMRT forms yield smelter lists — all without manual data entry.",
      "Confidence scoring is critical for trust. DOC360 assigns a confidence score to each extracted field, routing low-confidence extractions to a human review queue. This human-in-the-loop approach ensures accuracy while still automating the majority of document processing.",
      "The real power emerges when DOC360 syncs with other COMPLY360 modules. An extracted SDS automatically updates substance records in CRA360. A processed CMRT populates supplier data in MDD360. Documents become the input layer for your entire compliance platform.",
      "DOC360 Basic handles up to 500 documents per month with 10-language support — suitable for teams with moderate document volumes. DOC360 Pro removes volume limits, adds 30+ languages, and enables batch processing at enterprise scale.",
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

export function getAllBlogSlugs() {
  return blogPosts.map((p) => p.slug);
}
