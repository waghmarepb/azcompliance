import {
  comply360Modules,
  type Comply360Module,
} from "@/lib/site-content";

export type ModuleDetailExtra = {
  heroSubtitle: string;
  benefits: { title: string; description: string }[];
  regulations: string[];
  useCases: string[];
  integrations: string[];
};

export type ModuleDetail = Comply360Module & ModuleDetailExtra;

const moduleExtras: Record<string, ModuleDetailExtra> = {
  cra360: {
    heroSubtitle:
      "Centralise substance data, automate regulatory screening, and maintain audit-ready chemical compliance across your entire product portfolio.",
    benefits: [
      {
        title: "Unified Substance Database",
        description:
          "Consolidate BOMs, SDS data, and supplier declarations into one searchable substance registry.",
      },
      {
        title: "Automated List Screening",
        description:
          "Screen against 80+ global regulatory lists including SVHC, RoHS annexes, and Prop 65 automatically.",
      },
      {
        title: "IMDS Integration",
        description:
          "Manage IMDS workflows from data entry through submission with full audit trail.",
      },
      {
        title: "Supplier Portal",
        description:
          "Engage suppliers with a dedicated portal for declarations, CoCs, and compliance data collection.",
      },
    ],
    regulations: [
      "EU REACH",
      "RoHS Directive",
      "IMDS / IMDS2",
      "EU Battery Regulation",
      "Prop 65",
      "TSCA",
      "EPR Frameworks",
    ],
    useCases: [
      "Automotive OEM managing IMDS submissions across tier-1 suppliers",
      "Electronics manufacturer tracking RoHS compliance for global markets",
      "MSME building first chemical compliance program from scratch",
    ],
    integrations: ["IMDS", "Supplier ERP", "DOC360", "Lab test reports"],
  },
  cbam360: {
    heroSubtitle:
      "From in-scope goods identification to EU Registry submission — manage your entire CBAM compliance lifecycle in one platform.",
    benefits: [
      {
        title: "In-Scope Goods Identifier",
        description:
          "Automatically classify imported goods against CBAM product categories and CN codes.",
      },
      {
        title: "Emissions Calculator",
        description:
          "Calculate embedded emissions using default values or actual supplier-provided data.",
      },
      {
        title: "Certificate Registry",
        description:
          "Track CBAM certificate purchases, surrender obligations, and compliance deadlines.",
      },
      {
        title: "EU-Format Declarations",
        description:
          "Generate quarterly CBAM reports in the format required by the EU CBAM Registry.",
      },
    ],
    regulations: [
      "EU CBAM Regulation",
      "EU ETS Methodology",
      "CN Code Classification",
      "Quarterly Reporting Requirements",
    ],
    useCases: [
      "Steel importer preparing first CBAM quarterly declaration",
      "Multi-sector manufacturer managing CBAM across 6 product categories",
      "Procurement team collecting actual emissions data from overseas suppliers",
    ],
    integrations: ["Supplier portal", "Customs data", "CRA360", "DOC360"],
  },
  mdd360: {
    heroSubtitle:
      "Automate conflict minerals due diligence from CMRT collection through OECD 5-step documentation and audit-ready reporting.",
    benefits: [
      {
        title: "CMRT & EMRT Automation",
        description:
          "Collect, validate, and consolidate Conflict Minerals and Extended Minerals Reporting Templates at scale.",
      },
      {
        title: "Smelter Verification",
        description:
          "Cross-reference declared smelters against RMI conformant smelter lists automatically.",
      },
      {
        title: "OECD 5-Step Framework",
        description:
          "Document each step of the OECD due diligence guidance with structured workflows.",
      },
      {
        title: "Risk Escalation Engine",
        description:
          "Flag high-risk suppliers and smelters for review with automated escalation workflows.",
      },
    ],
    regulations: [
      "Dodd-Frank Section 1502",
      "EU Conflict Minerals Regulation",
      "OECD Due Diligence Guidance",
      "RMI CMRT / EMRT Standards",
    ],
    useCases: [
      "Electronics OEM collecting CMRTs from 200+ global suppliers",
      "Automotive tier-1 documenting OECD 5-step due diligence annually",
      "Manufacturer entering EU market with conflict minerals obligations",
    ],
    integrations: ["Supplier portal", "RMI smelter lists", "DOC360", "CRA360"],
  },
  doc360: {
    heroSubtitle:
      "Turn unstructured compliance documents into structured, actionable data — synced automatically across all COMPLY360 modules.",
    benefits: [
      {
        title: "AI-Powered Extraction",
        description:
          "Extract substance data, test results, and declarations from SDS, CoC, CMRT, and lab reports.",
      },
      {
        title: "Multi-Language Support",
        description:
          "Process documents in 30+ languages with confidence scoring and human-in-the-loop review.",
      },
      {
        title: "Batch Processing",
        description:
          "Handle high-volume document ingestion with queue management and progress tracking.",
      },
      {
        title: "Auto-Sync to 360 Modules",
        description:
          "Extracted data flows directly into CRA360, CBAM360, and MDD360 without manual re-entry.",
      },
    ],
    regulations: [
      "SDS (GHS / CLP)",
      "Certificates of Conformance",
      "CMRT / EMRT Forms",
      "Lab Test Reports",
    ],
    useCases: [
      "Compliance team processing 1,000+ supplier SDS documents quarterly",
      "OEM automating CoC extraction from global supplier base",
      "Organisation digitising paper compliance archives at scale",
    ],
    integrations: ["CRA360", "CBAM360", "MDD360", "Email ingestion", "API"],
  },
};

export function getModuleDetail(id: string): ModuleDetail | undefined {
  const module = comply360Modules.find((m) => m.id === id);
  const extra = moduleExtras[id];
  if (!module || !extra) return undefined;
  return { ...module, ...extra };
}

export function getAllModuleIds() {
  return comply360Modules.map((m) => m.id);
}
