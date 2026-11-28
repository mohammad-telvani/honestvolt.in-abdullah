// src/components/ProductCard.js
// Industrial product card component using pure JavaScript (React.createElement)

import React from "react";
import { Link } from "react-router-dom";
import { MessageCircle, Eye } from "lucide-react";
import { openWhatsApp, getProductEnquiryMessage } from "../utils/whatsapp.js";

export function ProductCard(props) {
  const { product } = props;

  if (!product) return null;

  const handleWhatsAppEnquiry = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const msg = getProductEnquiryMessage(product);
    openWhatsApp(msg);
  };

  return React.createElement(
    "div",
    { className: "hv-card h-100" },
    React.createElement(
      "div",
      { className: "hv-card-img-wrap" },
      React.createElement("img", {
        src: product.image,
        alt: `${product.name} - HONESTVOLT Industrial Supply`,
        className: "hv-card-img",
        loading: "lazy"
      }),
      product.featured &&
        React.createElement(
          "div",
          { className: "hv-card-badge" },
          React.createElement(
            "span",
            { className: "hv-badge-orange" },
            "Featured"
          )
        )
    ),
    React.createElement(
      "div",
      { className: "hv-card-body" },
      React.createElement(
        "div",
        { className: "hv-card-category" },
        product.categoryName || product.category
      ),
      React.createElement(
        "h3",
        { className: "hv-card-title h6" },
        React.createElement(
          Link,
          {
            to: `/products/${product.slug}`,
            className: "text-navy text-decoration-none"
          },
          product.name
        )
      ),
      React.createElement(
        "p",
        { className: "hv-card-text small" },
        product.shortDescription
      ),
      React.createElement(
        "div",
        { className: "hv-card-footer pt-3 border-top border-light-subtle" },
        React.createElement(
          Link,
          {
            to: `/products/${product.slug}`,
            className: "hv-btn hv-btn-sm hv-btn-outline-navy flex-grow-1"
          },
          React.createElement(Eye, { size: 15 }),
          React.createElement("span", null, "View Details")
        ),
        React.createElement(
          "button",
          {
            onClick: handleWhatsAppEnquiry,
            className: "hv-btn hv-btn-sm hv-btn-whatsapp flex-grow-1",
            title: `Request quotation for ${product.name} on WhatsApp`
          },
          React.createElement(MessageCircle, { size: 15 }),
          React.createElement("span", null, "Get Best Price")
        )
      )
    )
  );
}

export default ProductCard;
