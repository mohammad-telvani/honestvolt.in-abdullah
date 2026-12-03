// src/components/Footer.js
// Corporate footer component using pure JavaScript (React.createElement)

import React from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import companyData from "../data/company.js";
import useCategories from "../hooks/useCategories.js";
import { openWhatsApp, getGeneralEnquiryMessage } from "../utils/whatsapp.js";

// Clean SVG helpers for social platforms
function LinkedinIcon() {
  return React.createElement(
    "svg",
    { width: 15, height: 15, viewBox: "0 0 24 24", fill: "currentColor" },
    React.createElement("path", { d: "M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" })
  );
}

function TwitterIcon() {
  return React.createElement(
    "svg",
    { width: 15, height: 15, viewBox: "0 0 24 24", fill: "currentColor" },
    React.createElement("path", { d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" })
  );
}

function FacebookIcon() {
  return React.createElement(
    "svg",
    { width: 15, height: 15, viewBox: "0 0 24 24", fill: "currentColor" },
    React.createElement("path", { d: "M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" })
  );
}

function YoutubeIcon() {
  return React.createElement(
    "svg",
    { width: 15, height: 15, viewBox: "0 0 24 24", fill: "currentColor" },
    React.createElement("path", { d: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" })
  );
}

export function Footer() {
  const { categories } = useCategories();
  const currentYear = new Date().getFullYear();

  const handleWhatsAppClick = (e) => {
    e.preventDefault();
    openWhatsApp(getGeneralEnquiryMessage());
  };

  return React.createElement(
    "footer",
    { className: "hv-footer" },
    React.createElement(
      "div",
      { className: "container" },
      React.createElement(
        "div",
        { className: "row g-4 justify-content-between" },
        // Col 1: Brand Info & Logo
        React.createElement(
          "div",
          { className: "col-12 col-md-6 col-lg-4" },
          React.createElement(
            Link,
            { to: "/", className: "d-inline-block mb-3" },
            React.createElement("img", {
              src: companyData.logo,
              alt: companyData.logoAlt,
              style: { maxHeight: "62px", width: "auto", objectFit: "contain", filter: "brightness(0) invert(1)" }
            })
          ),
          React.createElement(
            "p",
            { className: "text-light opacity-75 small mb-3", style: { lineHeight: "1.7" } },
            "HONESTVOLT is an industrial engineering and automation supply company specializing in high-performance electrical switchgear, motor drives, controllers, and heavy machinery components for continuous industrial operations."
          ),
          React.createElement(
            "div",
            { className: "d-flex align-items-center gap-2 mb-3" },
            React.createElement(
              "span",
              { className: "badge bg-white bg-opacity-10 text-white font-monospace", style: { fontSize: "0.72rem" } },
              companyData.slogan
            )
          ),
          // Social Media Icons
          React.createElement(
            "div",
            { className: "d-flex align-items-center gap-2 pt-2" },
            React.createElement(
              "a",
              {
                href: companyData.socials.linkedin,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "btn btn-outline-light btn-sm rounded-circle p-2 d-inline-flex align-items-center justify-content-center",
                style: { width: "32px", height: "32px" },
                "aria-label": "LinkedIn"
              },
              React.createElement(LinkedinIcon, null)
            ),
            React.createElement(
              "a",
              {
                href: companyData.socials.twitter,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "btn btn-outline-light btn-sm rounded-circle p-2 d-inline-flex align-items-center justify-content-center",
                style: { width: "32px", height: "32px" },
                "aria-label": "Twitter"
              },
              React.createElement(TwitterIcon, null)
            ),
            React.createElement(
              "a",
              {
                href: companyData.socials.facebook,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "btn btn-outline-light btn-sm rounded-circle p-2 d-inline-flex align-items-center justify-content-center",
                style: { width: "32px", height: "32px" },
                "aria-label": "Facebook"
              },
              React.createElement(FacebookIcon, null)
            ),
            React.createElement(
              "a",
              {
                href: companyData.socials.youtube,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "btn btn-outline-light btn-sm rounded-circle p-2 d-inline-flex align-items-center justify-content-center",
                style: { width: "32px", height: "32px" },
                "aria-label": "YouTube"
              },
              React.createElement(YoutubeIcon, null)
            )
          )
        ),

        // Col 2: Product Categories
        React.createElement(
          "div",
          { className: "col-6 col-lg-2" },
          React.createElement("h3", { className: "hv-footer-heading" }, "Categories"),
          categories.map((cat) =>
            React.createElement(
              Link,
              {
                key: cat.id,
                to: `/products?category=${cat.slug}`,
                className: "hv-footer-link small"
              },
              cat.name
            )
          ),
          React.createElement(
            Link,
            {
              to: "/products",
              className: "hv-footer-link small text-cyan fw-bold mt-2"
            },
            "All 29+ Products â†’"
          )
        ),

        // Col 3: Quick Navigation
        React.createElement(
          "div",
          { className: "col-6 col-lg-2" },
          React.createElement("h3", { className: "hv-footer-heading" }, "Quick Links"),
          React.createElement(Link, { to: "/", className: "hv-footer-link small" }, "Home"),
          React.createElement(Link, { to: "/products", className: "hv-footer-link small" }, "Products Catalogue"),
          React.createElement(Link, { to: "/certifications", className: "hv-footer-link small" }, "Certifications & QA"),
          React.createElement(Link, { to: "/about", className: "hv-footer-link small" }, "About HONESTVOLT"),
          React.createElement(Link, { to: "/contact", className: "hv-footer-link small" }, "Contact & Inquiries")
        ),

        // Col 4: Central Contact Details
        React.createElement(
          "div",
          { className: "col-12 col-md-6 col-lg-4" },
          React.createElement("h3", { className: "hv-footer-heading" }, "Contact & Quotations"),
          React.createElement(
            "div",
            { className: "d-flex flex-column gap-3 small text-light opacity-90" },
            React.createElement(
              "div",
              { className: "d-flex align-items-start gap-2" },
              React.createElement(MapPin, { size: 16, className: "text-cyan mt-1 flex-shrink-0" }),
              React.createElement("span", null, companyData.address.fullAddress)
            ),
            React.createElement(
              "div",
              { className: "d-flex align-items-center gap-2" },
              React.createElement(Mail, { size: 16, className: "text-cyan flex-shrink-0" }),
              React.createElement("a", { href: `mailto:${companyData.email}`, className: "text-light text-decoration-none" }, companyData.email)
            ),
            React.createElement(
              "div",
              { className: "d-flex align-items-center gap-2" },
              React.createElement(Clock, { size: 16, className: "text-cyan flex-shrink-0" }),
              React.createElement("span", null, `${companyData.hours.days}: ${companyData.hours.timing}`)
            ),
            React.createElement(
              "div",
              { className: "pt-2" },
              React.createElement(
                "button",
                {
                  onClick: handleWhatsAppClick,
                  className: "hv-btn hv-btn-whatsapp hv-btn-sm w-100 justify-content-center"
                },
                React.createElement(MessageCircle, { size: 16 }),
                React.createElement("span", null, "Enquire on WhatsApp: " + companyData.whatsappNumber)
              )
            )
          )
        )
      ),

      // Footer Bottom Bar
      React.createElement(
        "div",
        { className: "hv-footer-bottom d-flex flex-column flex-md-row align-items-center justify-content-between gap-3" },
        React.createElement(
          "div",
          { className: "text-muted small" },
          `Â© ${currentYear} ${companyData.name} â€” ${companyData.tagline}. All Rights Reserved.`
        ),
        React.createElement(
          "div",
          { className: "d-flex align-items-center gap-3 small text-muted" },
          React.createElement("span", null, "Industrial B2B Quotation Portal"),
          React.createElement("span", null, "â€¢"),
          React.createElement(Link, { to: "/certifications", className: "text-muted text-decoration-none" }, "Standards & Verification")
        )
      )
    )
  );
}

export default Footer;

