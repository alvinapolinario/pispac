import type { DocCategory, NavItem } from "./types";

export const SITE_NAME = "PISPAC Framework";
export const SITE_DESCRIPTION =
  "Official operational documentation for the Provincial Internet Service Providers Alliance Corporation of Sultan Kudarat (PISPAC SK).";

export const CATEGORY_ORDER: DocCategory[] = [
  "Corporate Governance",
  "Regulatory Compliance",
  "Technical Standards",
  "Operations",
  "Finance",
  "Member Services",
  "Strategy & Reference",
];

export const CATEGORY_DESCRIPTIONS: Record<DocCategory, string> = {
  "Corporate Governance":
    "Constitution, membership, governance framework, agreements, HR, and branding.",
  "Regulatory Compliance":
    "DTIP, legal, risk, cybersecurity, disaster recovery, and business continuity.",
  "Technical Standards":
    "Engineering standards, NOC operations, audits, and quality assurance.",
  Operations:
    "Shared services, procurement, SOPs, and digital transformation.",
  Finance: "Finance, accounting, billing, and internal controls.",
  "Member Services": "Training programs and professional certification.",
  "Strategy & Reference":
    "Strategic plan, framework index, forms library, and privacy notices.",
};

export const NAVIGATION: NavItem[] = [
  {
    title: "Executive Summary",
    slug: "executive-summary",
    category: "Corporate Governance",
    file: "01 Executive Summary.md",
    description: "Stakeholder brief and alliance overview.",
    order: 1,
    documentId: "PISPAC-GOV-001",
  },
  {
    title: "Business Proposal",
    slug: "business-proposal",
    category: "Corporate Governance",
    file: "02 Business Proposal.md",
    description: "Strategic and operational case for formation.",
    order: 2,
    documentId: "PISPAC-GOV-002",
  },
  {
    title: "Constitution and By-Laws",
    slug: "constitution-and-by-laws",
    category: "Corporate Governance",
    file: "03 Constitution and By-Laws.md",
    description: "Articles of incorporation and internal rules.",
    order: 3,
    documentId: "PISPAC-GOV-003",
  },
  {
    title: "Membership Policy",
    slug: "membership-policy",
    category: "Corporate Governance",
    file: "04 Membership Policy.md",
    description: "Admission, tiers, fees, and member obligations.",
    order: 4,
    documentId: "PISPAC-GOV-004",
  },
  {
    title: "Governance Framework",
    slug: "governance-framework",
    category: "Corporate Governance",
    file: "05 Governance Framework.md",
    description: "Board structure, committees, and decision authority.",
    order: 5,
    documentId: "PISPAC-GOV-005",
  },
  {
    title: "Member Agreement",
    slug: "member-agreement",
    category: "Corporate Governance",
    file: "20 Member Agreement.md",
    description: "Contractual terms for Provincial Operating Partners.",
    order: 6,
    documentId: "PISPAC-OPS-020",
  },
  {
    title: "Service Level Agreement",
    slug: "service-level-agreement",
    category: "Corporate Governance",
    file: "21 Service Level Agreement.md",
    description: "NOC and shared service performance commitments.",
    order: 7,
    documentId: "PISPAC-OPS-021",
  },
  {
    title: "Human Resources Manual",
    slug: "human-resources-manual",
    category: "Corporate Governance",
    file: "25 HR Manual.md",
    description: "Employment policies and corporate staffing standards.",
    order: 8,
    documentId: "PISPAC-OPS-025",
  },
  {
    title: "Branding Guidelines",
    slug: "branding-guidelines",
    category: "Corporate Governance",
    file: "26 Branding Guidelines.md",
    description: "Logo usage, co-branding, and certification badges.",
    order: 9,
    documentId: "PISPAC-GOV-026",
  },
  {
    title: "DTIP Compliance Manual",
    slug: "dtip-compliance-manual",
    category: "Regulatory Compliance",
    file: "07 DTIP Compliance Manual.md",
    description: "Alliance DTIP registration and compliance pathway.",
    order: 10,
    documentId: "PISPAC-REG-007",
  },
  {
    title: "Legal Compliance Manual",
    slug: "legal-compliance-manual",
    category: "Regulatory Compliance",
    file: "12 Legal Compliance.md",
    description: "SEC, BIR, NTC, NPC, and LGU obligations.",
    order: 11,
    documentId: "PISPAC-REG-012",
  },
  {
    title: "Risk Management Manual",
    slug: "risk-management-manual",
    category: "Regulatory Compliance",
    file: "16 Risk Management.md",
    description: "Enterprise risk register and mitigation.",
    order: 12,
    documentId: "PISPAC-REG-016",
  },
  {
    title: "Cybersecurity Manual",
    slug: "cybersecurity-manual",
    category: "Regulatory Compliance",
    file: "17 Cybersecurity.md",
    description: "Information security controls and incident response.",
    order: 13,
    documentId: "PISPAC-REG-017",
  },
  {
    title: "Disaster Recovery Plan",
    slug: "disaster-recovery-plan",
    category: "Regulatory Compliance",
    file: "18 Disaster Recovery.md",
    description: "RTO/RPO targets and recovery runbooks.",
    order: 14,
    documentId: "PISPAC-REG-018",
  },
  {
    title: "Business Continuity Plan",
    slug: "business-continuity-plan",
    category: "Regulatory Compliance",
    file: "24 Business Continuity Plan.md",
    description: "Continuity of alliance operations during disruption.",
    order: 15,
    documentId: "PISPAC-REG-024",
  },
  {
    title: "Technical Standards",
    slug: "technical-standards",
    category: "Technical Standards",
    file: "06 Technical Standards.md",
    description: "Baseline network architecture and performance minimums.",
    order: 16,
    documentId: "PISPAC-TEC-006",
  },
  {
    title: "Engineering Standards",
    slug: "engineering-standards",
    category: "Technical Standards",
    file: "08 Engineering Standards.md",
    description: "Design review, fiber/wireless specs, and safety.",
    order: 17,
    documentId: "PISPAC-TEC-008",
  },
  {
    title: "Network Audit Manual",
    slug: "network-audit-manual",
    category: "Technical Standards",
    file: "10 Network Audit Manual.md",
    description: "Annual audit program and remediation workflow.",
    order: 18,
    documentId: "PISPAC-TEC-010",
  },
  {
    title: "NOC Operations Manual",
    slug: "noc-operations-manual",
    category: "Technical Standards",
    file: "14 NOC Operations.md",
    description: "24/7 monitoring, incidents, and escalation.",
    order: 19,
    documentId: "PISPAC-TEC-014",
  },
  {
    title: "Quality Assurance Manual",
    slug: "quality-assurance-manual",
    category: "Technical Standards",
    file: "22 Quality Assurance.md",
    description: "Provincial ISP Compliance Score methodology.",
    order: 20,
    documentId: "PISPAC-TEC-022",
  },
  {
    title: "Engineering Handbook",
    slug: "engineering-handbook",
    category: "Technical Standards",
    file: "28 Engineering Handbook.md",
    description: "Field reference for design and troubleshooting.",
    order: 21,
    documentId: "PISPAC-TEC-028",
  },
  {
    title: "Operations Manual",
    slug: "operations-manual",
    category: "Operations",
    file: "09 Operations Manual.md",
    description: "Shared services catalog and daily operations.",
    order: 22,
    documentId: "PISPAC-OPS-009",
  },
  {
    title: "Procurement Policy",
    slug: "procurement-policy",
    category: "Operations",
    file: "15 Procurement Policy.md",
    description: "Centralized purchasing and vendor management.",
    order: 23,
    documentId: "PISPAC-OPS-015",
  },
  {
    title: "SOP Manual",
    slug: "sop-manual",
    category: "Operations",
    file: "23 SOP Manual.md",
    description: "Standard operating procedures for core processes.",
    order: 24,
    documentId: "PISPAC-OPS-023",
  },
  {
    title: "Procurement Standards",
    slug: "procurement-standards",
    category: "Operations",
    file: "27 Procurement Standards.md",
    description: "Approved equipment list and incoming QC.",
    order: 25,
    documentId: "PISPAC-OPS-027",
  },
  {
    title: "Digital Transformation Roadmap",
    slug: "digital-transformation-roadmap",
    category: "Operations",
    file: "30 Digital Transformation Roadmap.md",
    description: "Five-year portal and automation plan.",
    order: 26,
    documentId: "PISPAC-OPS-030",
  },
  {
    title: "Finance and Accounting Manual",
    slug: "finance-and-accounting-manual",
    category: "Finance",
    file: "11 Finance and Accounting.md",
    description: "Budget, COA, billing, and BIR compliance.",
    order: 27,
    documentId: "PISPAC-FIN-011",
  },
  {
    title: "Training Manual",
    slug: "training-manual",
    category: "Member Services",
    file: "13 Training Manual.md",
    description: "Training Center programs and curricula.",
    order: 28,
    documentId: "PISPAC-MBR-013",
  },
  {
    title: "Training & Certification Program",
    slug: "training-certification-program",
    category: "Member Services",
    file: "29 Training & Certification Program.md",
    description: "Individual certification ladder and CE requirements.",
    order: 29,
    documentId: "PISPAC-MBR-029",
  },
  {
    title: "Framework Index",
    slug: "framework-index",
    category: "Strategy & Reference",
    file: "00 Framework Index.md",
    description: "Master register of all framework documents.",
    order: 30,
    documentId: "PISPAC-GOV-000",
  },
  {
    title: "Five-Year Strategic Plan",
    slug: "five-year-strategic-plan",
    category: "Strategy & Reference",
    file: "19 Five-Year Strategic Plan.md",
    description: "2026–2030 strategic themes and KPIs.",
    order: 31,
    documentId: "PISPAC-OPS-019",
  },
  {
    title: "Forms & Templates Pack",
    slug: "forms-templates-pack",
    category: "Strategy & Reference",
    file: "31 Forms & Templates Pack.md",
    description: "Consolidated PISPAC SK standard forms library.",
    order: 32,
    documentId: "PISPAC-OPS-031",
  },
  {
    title: "Privacy Policy & Notices",
    slug: "privacy-policy-notices",
    category: "Strategy & Reference",
    file: "32 Privacy Policy & Notices.md",
    description: "Corporate privacy policy and member subscriber notice.",
    order: 33,
    documentId: "PISPAC-REG-032",
  },
];

export function getNavByCategory(): Record<DocCategory, NavItem[]> {
  const grouped = {} as Record<DocCategory, NavItem[]>;
  for (const category of CATEGORY_ORDER) {
    grouped[category] = NAVIGATION.filter((item) => item.category === category).sort(
      (a, b) => a.order - b.order,
    );
  }
  return grouped;
}

export function getNavItem(slug: string): NavItem | undefined {
  return NAVIGATION.find((item) => item.slug === slug);
}

export function getAdjacentDocs(slug: string): {
  prev: NavItem | null;
  next: NavItem | null;
} {
  const index = NAVIGATION.findIndex((item) => item.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? NAVIGATION[index - 1] : null,
    next: index < NAVIGATION.length - 1 ? NAVIGATION[index + 1] : null,
  };
}
