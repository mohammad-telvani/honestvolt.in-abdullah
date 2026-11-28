// src/pages/About.js
// Corporate About Us page using pure JavaScript (React.createElement)

import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Cpu, Zap, Gauge, Target, Compass, Award, ArrowRight } from "lucide-react";
import Breadcrumb from "../components/Breadcrumb.js";
import SectionHeading from "../components/SectionHeading.js";
import CTASection from "../components/CTASection.js";

import companyData from "../data/company.js";

export function About() {
  useEffect(() => {
    document.title = `About Us | ${companyData.name} — ${companyData.tagline}`;
    window.scrollTo(0, 0);
  }, []);

  return React.createElement(
    "div",
    { className: "about-page" },

    // Breadcrumbs
    React.createElement(Breadcrumb, {
      items: [{ label: "About Us" }]
    }),

    // Hero Header
    React.createElement(
      "section",
      { className: "py-5 bg-navy text-white text-center" },
      React.createElement(
        "div",
        { className: "container py-4" },
        React.createElement(
          "span",
          { className: "hv-badge-orange mb-3" },
          "About HONESTVOLT"
        ),
        React.createElement(
          "h1",
          { className: "display-5 fw-bold text-white mb-3" },
          "Engineering Better Connections Between Power & Technology"
        ),
        React.createElement(
          "p",
          { className: "lead text-light opacity-75 mx-auto mb-0", style: { maxWidth: "720px" } },
          "A trusted partner for industrial automation equipment, electrical switchgear, motor drives, and advanced machinery systems."
        )
      )
    ),

    // Section 1: Company Introduction
    React.createElement(
      "section",
      { className: "py-5" },
      React.createElement(
        "div",
        { className: "container py-3" },
        React.createElement(
          "div",
          { className: "row align-items-center g-5" },
          React.createElement(
            "div",
            { className: "col-12 col-lg-6" },
            React.createElement(
              "span",
              { className: "hv-badge-blue mb-2" },
              "Who We Are"
            ),
            React.createElement(
              "h2",
              { className: "h2 fw-bold text-navy mb-3" },
              "Powering Industrial Infrastructure with Reliability"
            ),
            React.createElement(
              "p",
              { className: "text-muted mb-3", style: { lineHeight: "1.8" } },
              "HONESTVOLT is dedicated to supplying premium industrial automation and electrical machinery solutions. We bridge the critical gap between heavy electrical infrastructure and intelligent control technology, enabling manufacturing plants, machine builders, and commercial facilities to run efficiently and without interruption."
            ),
            React.createElement(
              "p",
              { className: "text-muted mb-4", style: { lineHeight: "1.8" } },
              "Our comprehensive portfolio spans low- and medium-voltage switchgear, programmable logic controllers (PLCs), variable frequency drives (VFDs), 3-phase electric motors, power generation solutions, and precision measurement instrumentation."
            ),
            React.createElement(
              "div",
              { className: "d-flex align-items-center gap-3" },
              React.createElement(
                Link,
                { to: "/products", className: "hv-btn hv-btn-primary" },
                React.createElement("span", null, "Explore Catalogue"),
                React.createElement(ArrowRight, { size: 16 })
              ),
              React.createElement(
                Link,
                { to: "/contact", className: "hv-btn hv-btn-outline-navy" },
                React.createElement("span", null, "Contact Our Team")
              )
            )
          ),
          React.createElement(
            "div",
            { className: "col-12 col-lg-6" },
            React.createElement(
              "div",
              { className: "p-4 p-md-5 bg-light-surface rounded-3 border border-light-subtle shadow-sm" },
              React.createElement("h3", { className: "h5 fw-bold text-navy mb-4 pb-2 border-bottom border-light-subtle" }, "Core Product Verticals"),
              React.createElement(
                "div",
                { className: "d-flex flex-column gap-3" },
                React.createElement(
                  "div",
                  { className: "d-flex align-items-start gap-3" },
                  React.createElement(ShieldCheck, { size: 24, className: "text-primary-blue mt-1 flex-shrink-0" }),
                  React.createElement(
                    "div",
                    null,
                    React.createElement("div", { className: "fw-bold text-navy" }, "Electrical Switchgear & Protection"),
                    React.createElement("div", { className: "small text-muted" }, "Air circuit breakers, MCCBs, MPCBs, industrial contactors, and custom distribution panels.")
                  )
                ),
                React.createElement(
                  "div",
                  { className: "d-flex align-items-start gap-3" },
                  React.createElement(Cpu, { size: 24, className: "text-primary-blue mt-1 flex-shrink-0" }),
                  React.createElement(
                    "div",
                    null,
                    React.createElement("div", { className: "fw-bold text-navy" }, "Automation & Machine Control"),
                    React.createElement("div", { className: "small text-muted" }, "PLCs, touch HMIs, AC variable speed drives, servo systems, and industrial networking.")
                  )
                ),
                React.createElement(
                  "div",
                  { className: "d-flex align-items-start gap-3" },
                  React.createElement(Zap, { size: 24, className: "text-primary-blue mt-1 flex-shrink-0" }),
                  React.createElement(
                    "div",
                    null,
                    React.createElement("div", { className: "fw-bold text-navy" }, "Motors & Power Equipment"),
                    React.createElement("div", { className: "small text-muted" }, "High-efficiency electric motors, motor-pump assemblies, DG sets, and cooling fans.")
                  )
                ),
                React.createElement(
                  "div",
                  { className: "d-flex align-items-start gap-3" },
                  React.createElement(Gauge, { size: 24, className: "text-primary-blue mt-1 flex-shrink-0" }),
                  React.createElement(
                    "div",
                    null,
                    React.createElement("div", { className: "fw-bold text-navy" }, "Measurement, Sensing & Control"),
                    React.createElement("div", { className: "small text-muted" }, "Digital multifunction panel meters, sensors, pressure switches, and solenoid valves.")
                  )
                )
              )
            )
          )
        )
      )
    ),

    // Section 2: Mission, Vision, and Commitment
    React.createElement(
      "section",
      { className: "py-5 bg-light-surface border-top border-bottom border-light-subtle" },
      React.createElement(
        "div",
        { className: "container py-3" },
        React.createElement(SectionHeading, {
          badge: "Our Foundations",
          title: "Mission, Vision & Commitment",
          description: "Guided by long-term B2B relationships, technical transparency, and genuine industrial engineering products."
        }),
        React.createElement(
          "div",
          { className: "row g-4" },
          // Mission Card
          React.createElement(
            "div",
            { className: "col-12 col-md-4" },
            React.createElement(
              "div",
              { className: "p-4 bg-white rounded-3 border border-light-subtle shadow-sm h-100" },
              React.createElement(
                "div",
                { className: "d-inline-flex p-3 rounded-2 bg-light-surface text-primary-blue mb-3" },
                React.createElement(Target, { size: 28 })
              ),
              React.createElement("h3", { className: "h5 fw-bold text-navy mb-2" }, "Our Mission"),
              React.createElement(
                "p",
                { className: "text-muted small mb-0", style: { lineHeight: "1.7" } },
                "To supply dependable, energy-efficient electrical switchgear and smart automation technologies that empower industrial businesses to maximize productivity and maintain uninterrupted operational uptime."
              )
            )
          ),
          // Vision Card
          React.createElement(
            "div",
            { className: "col-12 col-md-4" },
            React.createElement(
              "div",
              { className: "p-4 bg-white rounded-3 border border-light-subtle shadow-sm h-100" },
              React.createElement(
                "div",
                { className: "d-inline-flex p-3 rounded-2 bg-light-surface text-primary-blue mb-3" },
                React.createElement(Compass, { size: 28 })
              ),
              React.createElement("h3", { className: "h5 fw-bold text-navy mb-2" }, "Our Vision"),
              React.createElement(
                "p",
                { className: "text-muted small mb-0", style: { lineHeight: "1.7" } },
                "To be the most responsive and trustworthy B2B industrial destination, recognized across the manufacturing sector for technical precision, honest pricing, and prompt customer collaboration."
              )
            )
          ),
          // Commitment Card
          React.createElement(
            "div",
            { className: "col-12 col-md-4" },
            React.createElement(
              "div",
              { className: "p-4 bg-white rounded-3 border border-light-subtle shadow-sm h-100" },
              React.createElement(
                "div",
                { className: "d-inline-flex p-3 rounded-2 bg-light-surface text-primary-blue mb-3" },
                React.createElement(Award, { size: 28 })
              ),
              React.createElement("h3", { className: "h5 fw-bold text-navy mb-2" }, "Our Commitment"),
              React.createElement(
                "p",
                { className: "text-muted small mb-0", style: { lineHeight: "1.7" } },
                "We commit to complete transparency: authentic product documentation, straightforward quotations via WhatsApp, and dedicated procurement assistance for engineers, contractors, and facility managers."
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

export default About;
