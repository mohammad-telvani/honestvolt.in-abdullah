// src/pages/ProductDetails.js
// Dedicated Product Details Page using pure JavaScript (React.createElement)

import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { MessageCircle, FileText, CheckCircle2, ShieldAlert, HelpCircle, ArrowLeft } from "lucide-react";
import Breadcrumb from "../components/Breadcrumb.js";
import ProductCard from "../components/ProductCard.js";
import CTASection from "../components/CTASection.js";

import companyData from "../data/company.js";
import useProducts from "../hooks/useProducts.js";
import { openWhatsApp, getProductEnquiryMessage } from "../utils/whatsapp.js";

export function ProductDetails() {
  const { products, loading, error } = useProducts();
  const { slug } = useParams();

  const product = products.find((p) => p.slug === slug || p.id === slug);

  useEffect(() => {
    if (product) {
      document.title = `${product.name} | ${companyData.name} Industrial Catalog`;
    } else {
      document.title = `Product Not Found | ${companyData.name}`;
    }
    window.scrollTo(0, 0);
  }, [product]);

  if (loading) {
    return React.createElement("div",
      { className: "container py-5 text-center" },
      "Loading product details..."
    );
  }

  if (error) {
    return React.createElement("div",
      { className: "container py-5 text-danger" },
      "Unable to load product: " + error
    );
  }

  if (!product) {
    return React.createElement(
      "div",
      { className: "py-5 text-center container my-5" },
      React.createElement("h1", { className: "h3 text-navy mb-3" }, "Product Not Found"),
      React.createElement(
        "p",
        { className: "text-muted mb-4" },
        "The requested industrial equipment item could not be found in our catalogue."
      ),
      React.createElement(
        Link,
        { to: "/products", className: "hv-btn hv-btn-primary" },
        React.createElement(ArrowLeft, { size: 16 }),
        React.createElement("span", null, "Back to Products Catalogue")
      )
    );
  }

  const handleWhatsAppEnquiry = (e) => {
    e.preventDefault();
    const msg = getProductEnquiryMessage(product);
    openWhatsApp(msg);
  };

  // Find related products
  const relatedList = products
    .filter((p) => {
      if (p.id === product.id) return false;
      if (product.relatedProducts && product.relatedProducts.includes(p.id)) return true;
      return p.category === product.category;
    })
    .slice(0, 3);

  return React.createElement(
    "div",
    { className: "product-details-page" },

    // Breadcrumbs
    React.createElement(Breadcrumb, {
      items: [
        { label: "Products", to: "/products" },
        { label: product.categoryName, to: `/products?category=${product.category}` },
        { label: product.name }
      ]
    }),

    // Top Product Overview Grid
    React.createElement(
      "section",
      { className: "py-5" },
      React.createElement(
        "div",
        { className: "container" },
        React.createElement(
          "div",
          { className: "row g-5 align-items-start" },

          // Left Side: Image Showcase
          React.createElement(
            "div",
            { className: "col-12 col-lg-6" },
            React.createElement(
              "div",
              { className: "p-4 bg-light-surface rounded-3 border border-light-subtle shadow-sm position-relative overflow-hidden" },
              React.createElement("img", {
                src: product.image,
                alt: `${product.name} - Technical Diagram & Product Image`,
                className: "w-100 rounded-2 shadow-sm",
                style: { maxHeight: "420px", objectFit: "contain", background: "#FFFFFF" }
              }),
              React.createElement(
                "div",
                { className: "d-flex align-items-center justify-content-between mt-3 pt-3 border-top border-light-subtle small text-muted" },
                React.createElement("span", null, "Category: " + product.categoryName),
                React.createElement(
                  "span",
                  { className: "badge bg-white text-navy border" },
                  "Quotation Model"
                )
              )
            ),
            // Assurance Banner below image
            React.createElement(
              "div",
              { className: "mt-4 p-3 bg-white rounded-3 border border-light-subtle d-flex align-items-center gap-3" },
              React.createElement(
                "div",
                { className: "p-2 rounded-2 bg-light text-primary-blue" },
                React.createElement(ShieldAlert, { size: 24 })
              ),
              React.createElement(
                "div",
                null,
                React.createElement("div", { className: "fw-bold small text-navy" }, "Genuine Industrial Grade Sourcing"),
                React.createElement(
                  "div",
                  { className: "text-muted small" },
                  "All equipment complies with industrial electrical standards and OEM warranty policies."
                )
              )
            )
          ),

          // Right Side: Product Information & Action Buttons
          React.createElement(
            "div",
            { className: "col-12 col-lg-6" },
            React.createElement(
              "div",
              { className: "mb-2" },
              React.createElement(
                Link,
                {
                  to: `/products?category=${product.category}`,
                  className: "hv-badge-blue text-decoration-none"
                },
                product.categoryName
              )
            ),
            React.createElement(
              "h1",
              { className: "h2 fw-bold text-navy mb-3" },
              product.name
            ),
            React.createElement(
              "p",
              { className: "lead text-muted mb-4", style: { fontSize: "1.05rem" } },
              product.shortDescription
            ),

            // Key Highlights List
            React.createElement(
              "div",
              { className: "mb-4" },
              React.createElement("h3", { className: "h6 fw-bold text-navy text-uppercase tracking-wider mb-2" }, "Key Features & Applications:"),
              React.createElement(
                "ul",
                { className: "list-unstyled mb-0 d-flex flex-column gap-2" },
                product.features &&
                  product.features.map((feat, idx) =>
                    React.createElement(
                      "li",
                      { key: idx, className: "d-flex align-items-start gap-2 small text-secondary" },
                      React.createElement(CheckCircle2, { size: 16, className: "text-primary-blue mt-1 flex-shrink-0" }),
                      React.createElement("span", null, feat)
                    )
                  )
              )
            ),

            // Action Buttons
            React.createElement(
              "div",
              { className: "p-4 bg-light-surface rounded-3 border border-light-subtle mb-4" },
              React.createElement(
                "div",
                { className: "d-flex align-items-center justify-content-between mb-3" },
                React.createElement(
                  "div",
                  null,
                  React.createElement("span", { className: "text-muted small d-block" }, "Pricing & Delivery"),
                  React.createElement("strong", { className: "text-navy" }, "Competitive B2B Quotations")
                ),
                React.createElement(
                  "span",
                  { className: "badge bg-success-subtle text-success border border-success-subtle px-2 py-1" },
                  "Inquiries Accepted"
                )
              ),
              React.createElement(
                "div",
                { className: "d-grid gap-2" },
                React.createElement(
                  "button",
                  {
                    onClick: handleWhatsAppEnquiry,
                    className: "hv-btn hv-btn-whatsapp hv-btn-lg justify-content-center"
                  },
                  React.createElement(MessageCircle, { size: 20 }),
                  React.createElement("span", null, "Get Best Price on WhatsApp")
                ),
                React.createElement(
                  Link,
                  {
                    to: `/contact?product=${encodeURIComponent(product.name)}`,
                    className: "hv-btn hv-btn-outline-navy justify-content-center"
                  },
                  React.createElement(FileText, { size: 18 }),
                  React.createElement("span", null, "Request Formal Written Quote")
                )
              ),
              React.createElement(
                "p",
                { className: "text-muted small text-center mt-3 mb-0" },
                "Clicking will open WhatsApp with product details prefilled for rapid response."
              )
            )
          )
        )
      )
    ),

    // Technical Description & Specifications Section
    React.createElement(
      "section",
      { className: "py-5 bg-light-surface border-top border-bottom border-light-subtle" },
      React.createElement(
        "div",
        { className: "container" },
        React.createElement(
          "div",
          { className: "row g-4" },
          // Technical Overview
          React.createElement(
            "div",
            { className: "col-12 col-lg-7" },
            React.createElement(
              "div",
              { className: "p-4 p-md-5 bg-white rounded-3 border border-light-subtle h-100 shadow-sm" },
              React.createElement("h2", { className: "h4 fw-bold text-navy mb-3" }, "Product Overview & Description"),
              React.createElement("p", { className: "text-muted mb-4", style: { lineHeight: "1.8" } }, product.description),
              React.createElement("h3", { className: "h6 fw-bold text-navy mb-2" }, "Ordering & Procurement Guidelines:"),
              React.createElement(
                "p",
                { className: "text-muted small mb-0" },
                "To ensure exact compatibility with your existing control panels, switchgear busbars, or PLC networks, please specify full electrical requirements (rated current, control voltage, breaking capacity, or mounting configuration) in your WhatsApp message."
              )
            )
          ),

          // Technical Specifications Table / Notice
          React.createElement(
            "div",
            { className: "col-12 col-lg-5" },
            React.createElement(
              "div",
              { className: "p-4 p-md-5 bg-white rounded-3 border border-light-subtle h-100 shadow-sm" },
              React.createElement("h2", { className: "h5 fw-bold text-navy mb-3" }, "Technical Specifications"),
              React.createElement(
                "div",
                { className: "table-responsive mb-3" },
                React.createElement(
                  "table",
                  { className: "table table-sm table-bordered align-middle mb-0" },
                  React.createElement(
                    "tbody",
                    null,
                    product.specifications &&
                      product.specifications.map((spec, idx) =>
                        React.createElement(
                          "tr",
                          { key: idx },
                          React.createElement("th", { className: "bg-light-surface text-navy small fw-semibold w-50" }, spec.label),
                          React.createElement("td", { className: "small text-secondary" }, spec.value)
                        )
                      )
                  )
                )
              ),
              // Compliance & Non-Fabrication Notice as requested by User Prompt
              React.createElement(
                "div",
                { className: "p-3 bg-light-surface rounded-2 border border-light-subtle text-muted small d-flex align-items-start gap-2" },
                React.createElement(HelpCircle, { size: 18, className: "text-primary-blue mt-1 flex-shrink-0" }),
                React.createElement(
                  "div",
                  null,
                  React.createElement(
                    "strong",
                    { className: "d-block text-navy" },
                    product.specificationsMessage || "Contact our team for detailed technical specifications."
                  ),
                  "We supply certified products with manufacturer test certificates, datasheets, and dimension drawings upon enquiry."
                )
              )
            )
          )
        )
      )
    ),

    // Related Products Section
    relatedList.length > 0 &&
      React.createElement(
        "section",
        { className: "py-5" },
        React.createElement(
          "div",
          { className: "container" },
          React.createElement(
            "div",
            { className: "d-flex align-items-center justify-content-between mb-4" },
            React.createElement(
              "div",
              null,
              React.createElement("h2", { className: "h4 fw-bold text-navy mb-1" }, "Related Industrial Products"),
              React.createElement("p", { className: "text-muted small mb-0" }, "Frequently procured together in electrical and automation projects.")
            ),
            React.createElement(
              Link,
              {
                to: `/products?category=${product.category}`,
                className: "hv-btn hv-btn-sm hv-btn-outline-navy d-none d-sm-inline-flex"
              },
              "View Category"
            )
          ),
          React.createElement(
            "div",
            { className: "row g-4" },
            relatedList.map((rel) =>
              React.createElement(
                "div",
                { key: rel.id, className: "col-12 col-md-4" },
                React.createElement(ProductCard, { product: rel })
              )
            )
          )
        )
      ),

    // CTA Section
    React.createElement(CTASection, null)
  );
}

export default ProductDetails;
