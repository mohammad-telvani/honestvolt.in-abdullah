// src/pages/Contact.js
// Corporate Contact & WhatsApp Quotation page using pure JavaScript (React.createElement)

import React, { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import Breadcrumb from "../components/Breadcrumb.js";
import SectionHeading from "../components/SectionHeading.js";
import ContactForm from "../components/ContactForm.js";

import companyData from "../data/company.js";
import { openWhatsApp, getGeneralEnquiryMessage } from "../utils/whatsapp.js";

export function Contact() {
  const [searchParams] = useSearchParams();
  const prefilledProduct = searchParams.get("product") || "";

  useEffect(() => {
    document.title = `Contact Us & Quotations | ${companyData.name}`;
    window.scrollTo(0, 0);
  }, []);

  const handleDirectWhatsApp = (e) => {
    e.preventDefault();
    openWhatsApp(getGeneralEnquiryMessage());
  };

  return React.createElement(
    "div",
    { className: "contact-page" },

    // Breadcrumbs
    React.createElement(Breadcrumb, {
      items: [{ label: "Contact Us" }]
    }),

    // Header Banner
    React.createElement(
      "section",
      { className: "py-5 bg-light-surface border-bottom border-light-subtle" },
      React.createElement(
        "div",
        { className: "container text-center" },
        React.createElement(SectionHeading, {
          badge: "B2B Quotations Desk",
          title: "Let's Discuss Your Industrial Requirements",
          description: "Have a product requirement or need a quotation? Contact our team and we will be happy to assist you."
        })
      )
    ),

    // Main Contact Section (2 Columns)
    React.createElement(
      "section",
      { className: "py-5" },
      React.createElement(
        "div",
        { className: "container" },
        React.createElement(
          "div",
          { className: "row g-5" },

          // Left Column: Contact Information Cards
          React.createElement(
            "div",
            { className: "col-12 col-lg-5" },
            React.createElement("h2", { className: "h4 fw-bold text-navy mb-3" }, "Get in Touch Directly"),
            React.createElement(
              "p",
              { className: "text-muted mb-4", style: { lineHeight: "1.7" } },
              "Whether you require technical datasheets, pricing for high-volume switchgear panels, or specialized automation controller recommendations, our technical desk is ready to assist."
            ),

            // Card 1: WhatsApp Priority Desk
            React.createElement(
              "div",
              { className: "p-4 rounded-3 bg-light-surface border border-light-subtle mb-3 shadow-sm" },
              React.createElement(
                "div",
                { className: "d-flex align-items-center gap-3 mb-2" },
                React.createElement(
                  "div",
                  { className: "p-2 rounded-circle bg-success text-white d-inline-flex" },
                  React.createElement(MessageCircle, { size: 22 })
                ),
                React.createElement(
                  "div",
                  null,
                  React.createElement("div", { className: "text-muted small fw-semibold text-uppercase" }, "Instant WhatsApp Quotation"),
                  React.createElement("div", { className: "h6 fw-bold text-navy mb-0" }, companyData.whatsappNumber)
                )
              ),
              React.createElement(
                "p",
                { className: "text-muted small mb-3" },
                "Fastest channel for price inquiries, brand options, and stock availability."
              ),
              React.createElement(
                "button",
                {
                  onClick: handleDirectWhatsApp,
                  className: "hv-btn hv-btn-whatsapp hv-btn-sm w-100 justify-content-center"
                },
                React.createElement(MessageCircle, { size: 16 }),
                React.createElement("span", null, "Chat with Sales Desk")
              )
            ),

            // Card 2: Phone & Email
            React.createElement(
              "div",
              { className: "p-4 rounded-3 bg-white border border-light-subtle mb-3 shadow-sm" },
              React.createElement(
                "div",
                { className: "d-flex align-items-center gap-3 mb-3" },
                React.createElement(
                  "div",
                  { className: "p-2 rounded-circle bg-light text-primary-blue d-inline-flex" },
                  React.createElement(Phone, { size: 20 })
                ),
                React.createElement(
                  "div",
                  null,
                  React.createElement("div", { className: "text-muted small fw-semibold text-uppercase" }, "Telephone Support"),
                  React.createElement("div", { className: "fw-bold text-navy" }, companyData.phone)
                )
              ),
              React.createElement(
                "div",
                { className: "d-flex align-items-center gap-3" },
                React.createElement(
                  "div",
                  { className: "p-2 rounded-circle bg-light text-primary-blue d-inline-flex" },
                  React.createElement(Mail, { size: 20 })
                ),
                React.createElement(
                  "div",
                  null,
                  React.createElement("div", { className: "text-muted small fw-semibold text-uppercase" }, "Email Enquiries"),
                  React.createElement(
                    "a",
                    { href: `mailto:${companyData.email}`, className: "fw-bold text-primary-blue text-decoration-none" },
                    companyData.email
                  )
                )
              )
            ),

            // Card 3: Business Address & Timings
            React.createElement(
              "div",
              { className: "p-4 rounded-3 bg-white border border-light-subtle shadow-sm" },
              React.createElement(
                "div",
                { className: "d-flex align-items-start gap-3 mb-3" },
                React.createElement(
                  "div",
                  { className: "p-2 rounded-circle bg-light text-primary-blue d-inline-flex mt-1" },
                  React.createElement(MapPin, { size: 20 })
                ),
                React.createElement(
                  "div",
                  null,
                  React.createElement("div", { className: "text-muted small fw-semibold text-uppercase" }, "Office & Supply Depot"),
                  React.createElement("div", { className: "fw-bold text-navy mb-1" }, companyData.legalName),
                  React.createElement("div", { className: "text-muted small" }, companyData.address.fullAddress)
                )
              ),
              React.createElement(
                "div",
                { className: "d-flex align-items-start gap-3 pt-3 border-top border-light-subtle" },
                React.createElement(
                  "div",
                  { className: "p-2 rounded-circle bg-light text-primary-blue d-inline-flex mt-1" },
                  React.createElement(Clock, { size: 20 })
                ),
                React.createElement(
                  "div",
                  null,
                  React.createElement("div", { className: "text-muted small fw-semibold text-uppercase" }, "Business Hours"),
                  React.createElement("div", { className: "text-navy small fw-semibold" }, `${companyData.hours.days}: ${companyData.hours.timing}`),
                  React.createElement("div", { className: "text-muted small" }, companyData.hours.sunday)
                )
              )
            )
          ),

          // Right Column: Quotation Form
          React.createElement(
            "div",
            { className: "col-12 col-lg-7" },
            React.createElement(ContactForm, { initialProduct: prefilledProduct })
          )
        )
      )
    )
  );
}

export default Contact;
