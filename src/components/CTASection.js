// src/components/CTASection.js
// Industrial call-to-action banner component using pure JavaScript (React.createElement)

import React from "react";
import { Link } from "react-router-dom";
import { MessageCircle, FileText, Zap } from "lucide-react";
import { openWhatsApp, getGeneralEnquiryMessage } from "../utils/whatsapp.js";

export function CTASection() {
  const handleWhatsAppChat = (e) => {
    e.preventDefault();
    openWhatsApp(getGeneralEnquiryMessage());
  };

  return React.createElement(
    "section",
    { className: "hv-cta-section text-white position-relative" },
    React.createElement(
      "div",
      { className: "container position-relative" },
      React.createElement(
        "div",
        { className: "row align-items-center justify-content-between g-4" },
        React.createElement(
          "div",
          { className: "col-12 col-lg-8" },
          React.createElement(
            "div",
            { className: "d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill bg-white bg-opacity-10 mb-3" },
            React.createElement(Zap, { size: 14, className: "text-orange" }),
            React.createElement("span", { className: "small fw-semibold text-uppercase tracking-wider" }, "Rapid Quotation Desk")
          ),
          React.createElement(
            "h2",
            { className: "h1 fw-bold mb-3 text-white" },
            "Looking for the Right Industrial Solution?"
          ),
          React.createElement(
            "p",
            { className: "lead text-light opacity-75 mb-0", style: { maxWidth: "620px" } },
            "Connect with our team to find suitable automation products and machinery solutions for your business."
          )
        ),
        React.createElement(
          "div",
          { className: "col-12 col-lg-4 text-lg-end" },
          React.createElement(
            "div",
            { className: "d-flex flex-column flex-sm-row flex-lg-column gap-3 justify-content-lg-end" },
            React.createElement(
              Link,
              {
                to: "/contact",
                className: "hv-btn hv-btn-primary hv-btn-lg justify-content-center"
              },
              React.createElement(FileText, { size: 18 }),
              React.createElement("span", null, "Request a Quotation")
            ),
            React.createElement(
              "button",
              {
                onClick: handleWhatsAppChat,
                className: "hv-btn hv-btn-whatsapp hv-btn-lg justify-content-center",
                title: "Chat with HONESTVOLT on WhatsApp"
              },
              React.createElement(MessageCircle, { size: 18 }),
              React.createElement("span", null, "Chat on WhatsApp")
            )
          )
        )
      )
    )
  );
}

export default CTASection;
