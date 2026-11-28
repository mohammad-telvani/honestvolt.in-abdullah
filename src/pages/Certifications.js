// src/pages/Certifications.js
// Certifications and Documentation page using pure JavaScript (React.createElement)

import React, { useEffect } from "react";
import { FileCheck, Receipt, Award, ShieldCheck, Building2, BadgeCheck, MessageCircle, Info } from "lucide-react";
import Breadcrumb from "../components/Breadcrumb.js";
import SectionHeading from "../components/SectionHeading.js";
import CTASection from "../components/CTASection.js";

import companyData from "../data/company.js";
import certificates from "../data/certificates.js";
import { openWhatsApp } from "../utils/whatsapp.js";

export function Certifications() {
  useEffect(() => {
    document.title = `Certifications & Standards | ${companyData.name}`;
    window.scrollTo(0, 0);
  }, []);

  const getIcon = (iconName) => {
    switch (iconName) {
      case "FileCheck":
        return React.createElement(FileCheck, { size: 30 });
      case "Receipt":
        return React.createElement(Receipt, { size: 30 });
      case "Award":
        return React.createElement(Award, { size: 30 });
      case "ShieldCheck":
        return React.createElement(ShieldCheck, { size: 30 });
      case "Building2":
        return React.createElement(Building2, { size: 30 });
      default:
        return React.createElement(BadgeCheck, { size: 30 });
    }
  };

  const handleRequestDocument = (cert) => {
    const message = `Hello HONESTVOLT Compliance Team,

I am requesting documentation / compliance verification regarding:
Certificate: ${cert.title}
Category: ${cert.category}
Issuing Authority: ${cert.issuingAuthority}

Please share the official verification document or certificate copy for our vendor approval process.

Thank you.`;
    openWhatsApp(message);
  };

  return React.createElement(
    "div",
    { className: "certifications-page" },

    // Breadcrumbs
    React.createElement(Breadcrumb, {
      items: [{ label: "Certifications & Quality Standards" }]
    }),

    // Page Header
    React.createElement(
      "section",
      { className: "py-5 bg-light-surface border-bottom border-light-subtle" },
      React.createElement(
        "div",
        { className: "container" },
        React.createElement(SectionHeading, {
          badge: "Compliance & Governance",
          title: "Certifications & Quality Standards",
          description: "We believe in transparent business practices and maintaining professional quality standards."
        }),
        // Transparency Disclaimer
        React.createElement(
          "div",
          { className: "p-3 bg-white rounded-3 border border-light-subtle shadow-sm mx-auto", style: { maxWidth: "780px" } },
          React.createElement(
            "div",
            { className: "d-flex align-items-start gap-3" },
            React.createElement(Info, { size: 22, className: "text-primary-blue mt-1 flex-shrink-0" }),
            React.createElement(
              "div",
              null,
              React.createElement(
                "h4",
                { className: "h6 fw-bold text-navy mb-1" },
                "Transparent Verification Policy"
              ),
              React.createElement(
                "p",
                { className: "text-muted small mb-0" },
                "HONESTVOLT adheres to strict compliance guidelines. Verified corporate registration copies, GST records, and manufacturer routine test reports are shared with authorized B2B buyers upon enquiry to prevent document misuse."
              )
            )
          )
        )
      )
    ),

    // Certificate Cards Grid
    React.createElement(
      "section",
      { className: "py-5" },
      React.createElement(
        "div",
        { className: "container" },
        React.createElement(
          "div",
          { className: "row g-4" },
          certificates.map((cert) =>
            React.createElement(
              "div",
              { key: cert.id, className: "col-12 col-md-6 col-lg-4" },
              React.createElement(
                "div",
                { className: "hv-card p-4 h-100 justify-content-between" },
                React.createElement(
                  "div",
                  null,
                  React.createElement(
                    "div",
                    { className: "d-flex align-items-center justify-content-between mb-3" },
                    React.createElement(
                      "div",
                      { className: "text-primary-blue d-inline-flex p-2 bg-light-surface rounded-2" },
                      getIcon(cert.icon)
                    ),
                    React.createElement(
                      "span",
                      { className: "badge bg-light text-navy border font-monospace", style: { fontSize: "0.72rem" } },
                      cert.status
                    )
                  ),
                  React.createElement(
                    "span",
                    { className: "text-uppercase fw-bold text-primary-blue", style: { fontSize: "0.7rem", letterSpacing: "0.05em" } },
                    cert.category
                  ),
                  React.createElement(
                    "h3",
                    { className: "h5 fw-bold text-navy mt-1 mb-2" },
                    cert.title
                  ),
                  React.createElement(
                    "p",
                    { className: "text-muted small mb-3" },
                    cert.placeholderNote
                  ),
                  React.createElement(
                    "div",
                    { className: "small text-secondary mb-4 pb-2 border-top border-light-subtle pt-2" },
                    React.createElement("strong", { className: "text-navy d-block" }, "Issuing Authority:"),
                    React.createElement("span", { className: "text-muted" }, cert.issuingAuthority)
                  )
                ),
                React.createElement(
                  "div",
                  { className: "mt-auto pt-3 border-top border-light-subtle" },
                  React.createElement(
                    "button",
                    {
                      onClick: () => handleRequestDocument(cert),
                      className: "hv-btn hv-btn-sm hv-btn-outline-navy w-100 justify-content-center"
                    },
                    React.createElement(MessageCircle, { size: 16 }),
                    React.createElement("span", null, "Request Document on WhatsApp")
                  )
                )
              )
            )
          )
        )
      )
    ),

    // CTA Section
    React.createElement(CTASection, null)
  );
}

export default Certifications;
