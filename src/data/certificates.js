// src/data/certificates.js
// Centralized certificates & compliance documentation configuration for HONESTVOLT

export const certificates = [
  {
    id: "company-registration",
    title: "Company Registration Certificate",
    category: "Legal & Corporate",
    issuingAuthority: "Ministry of Corporate Affairs / Registrar of Companies",
    status: "Active / Verified",
    documentAvailable: false,
    documentUrl: null,
    placeholderNote: "Official corporate incorporation document. Contact our compliance desk or request verified copies via WhatsApp.",
    icon: "FileCheck"
  },
  {
    id: "gst-registration",
    title: "GST Registration Certificate",
    category: "Tax Compliance",
    issuingAuthority: "Goods and Services Tax Department, Government of India",
    status: "Active / Registered",
    documentAvailable: false,
    documentUrl: null,
    placeholderNote: "Registered GST verification details for B2B tax invoicing. Available to commercial clients upon formal quotation.",
    icon: "Receipt"
  },
  {
    id: "trade-licences",
    title: "Commercial Trade Licences",
    category: "Municipal & Trade",
    issuingAuthority: "Municipal Corporation / Industrial Development Authority",
    status: "Active / In Compliance",
    documentAvailable: false,
    documentUrl: null,
    placeholderNote: "Authorized industrial trade permits for storage, distribution, and supply of electrical machinery and automation equipment.",
    icon: "Award"
  },
  {
    id: "quality-standards",
    title: "Quality & Inspection Benchmarks",
    category: "Quality Assurance",
    issuingAuthority: "Industrial Standard Testing & Manufacturer QA Protocols",
    status: "Verified by Manufacturer Standards",
    documentAvailable: false,
    documentUrl: null,
    placeholderNote: "All distributed products conform to respective OEM factory testing certificates, routine test reports, and Indian/IEC standards.",
    icon: "ShieldCheck"
  },
  {
    id: "manufacturer-authorizations",
    title: "Manufacturer Authorized Dealerships",
    category: "Channel Partnering",
    issuingAuthority: "Industrial Equipment & Switchgear OEM Manufacturers",
    status: "Partner Authorizations on Request",
    documentAvailable: false,
    documentUrl: null,
    placeholderNote: "Original OEM authorization letters and channel certificates for project tenders are available upon request.",
    icon: "Building2"
  },
  {
    id: "business-documents",
    title: "MSME / Industrial Enterprise Documentation",
    category: "Enterprise Certification",
    issuingAuthority: "Ministry of Micro, Small and Medium Enterprises",
    status: "Enterprise Registration",
    documentAvailable: false,
    documentUrl: null,
    placeholderNote: "Registered industrial enterprise documentation for government tenders and corporate vendor empanelment.",
    icon: "BadgeCheck"
  }
];

export default certificates;
