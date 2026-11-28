// src/components/Hero.js
// Industrial hero banner component using pure JavaScript (React.createElement)

import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle, Zap, Shield, Cpu } from "lucide-react";
import { openWhatsApp, getGeneralEnquiryMessage } from "../utils/whatsapp.js";

export function Hero() {
  const handleGetBestPrice = (e) => {
    e.preventDefault();
    openWhatsApp(getGeneralEnquiryMessage());
  };

  return React.createElement(
    "section",
    { className: "hv-hero-section" },
    React.createElement("div", { className: "hv-hero-pattern" }),
    React.createElement(
      "div",
      { className: "container position-relative" },
      React.createElement(
        "div",
        { className: "row align-items-center g-5" },
        // Text Column
        React.createElement(
          "div",
          { className: "col-12 col-lg-7" },
          // Top Tag
          React.createElement(
            "div",
            { className: "d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill bg-white bg-opacity-10 border border-white border-opacity-15 mb-3" },
            React.createElement(Zap, { size: 15, className: "text-orange" }),
            React.createElement(
              "span",
              { className: "small fw-semibold text-white letter-spacing-1 text-uppercase", style: { fontSize: "0.78rem" } },
              "HONESTVOLT — AUTOMATION & MACHINERY"
            )
          ),
          // Main Heading
          React.createElement(
            "h1",
            { className: "hv-hero-title" },
            "POWERING INDUSTRIES WITH ",
            React.createElement("span", { className: "text-gradient" }, "SMART AUTOMATION"),
            " & RELIABLE MACHINERY"
          ),
          // Description
          React.createElement(
            "p",
            { className: "hv-hero-description" },
            "Your trusted destination for industrial automation, electrical switchgear, motor solutions, and advanced machinery products."
          ),
          // Action Buttons
          React.createElement(
            "div",
            { className: "hv-hero-buttons d-flex align-items-center gap-3 mb-4" },
            React.createElement(
              Link,
              {
                to: "/products",
                className: "hv-btn hv-btn-primary hv-btn-lg"
              },
              React.createElement("span", null, "Explore Products"),
              React.createElement(ArrowRight, { size: 18 })
            ),
            React.createElement(
              "button",
              {
                onClick: handleGetBestPrice,
                className: "hv-btn hv-btn-whatsapp hv-btn-lg",
                title: "Get Best Price on WhatsApp"
              },
              React.createElement(MessageCircle, { size: 18 }),
              React.createElement("span", null, "Get Best Price")
            )
          ),
          // Key Trust Pillars Micro-Bar
          React.createElement(
            "div",
            { className: "d-flex align-items-center flex-wrap gap-4 pt-3 border-top border-white border-opacity-10 text-white opacity-75 small" },
            React.createElement(
              "div",
              { className: "d-flex align-items-center gap-2" },
              React.createElement(Shield, { size: 16, className: "text-cyan" }),
              React.createElement("span", null, "Heavy-Duty Switchgear")
            ),
            React.createElement(
              "div",
              { className: "d-flex align-items-center gap-2" },
              React.createElement(Cpu, { size: 16, className: "text-cyan" }),
              React.createElement("span", null, "Modular PLC & Drives")
            ),
            React.createElement(
              "div",
              { className: "d-flex align-items-center gap-2" },
              React.createElement(Zap, { size: 16, className: "text-orange" }),
              React.createElement("span", null, "Instant WhatsApp Quotes")
            )
          )
        ),
        // Image Column
        React.createElement(
          "div",
          { className: "col-12 col-lg-5" },
          React.createElement(
            "div",
            { className: "hv-hero-image-wrap" },
            React.createElement("img", {
              src: "/images/hero/hero-industrial.jpg",
              alt: "Industrial Control Panels, Switchgear and Machinery - HONESTVOLT",
              className: "w-100 h-auto",
              style: { display: "block" }
            })
          )
        )
      )
    )
  );
}

export default Hero;
