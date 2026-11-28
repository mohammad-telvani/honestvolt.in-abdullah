// src/components/IndustryCard.js
// Industry sector card using overlay image design — pure JavaScript (React.createElement)

import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export function IndustryCard(props) {
  const { name, description, image } = props;

  return React.createElement(
    "div",
    { className: "hv-industry-card" },
    // Background image
    React.createElement("img", {
      src: image,
      alt: name + " - HONESTVOLT Industrial Automation",
      loading: "lazy"
    }),
    // Gradient overlay with text
    React.createElement(
      "div",
      { className: "hv-industry-card-overlay" },
      React.createElement(
        "h3",
        { className: "h6 fw-bold mb-1", style: { color: "#fff", margin: 0 } },
        name
      ),
      React.createElement(
        "p",
        { className: "small mb-2", style: { color: "rgba(255,255,255,0.78)", lineHeight: "1.4" } },
        description
      ),
      React.createElement(
        Link,
        {
          to: "/products",
          className: "d-inline-flex align-items-center gap-1 small fw-semibold",
          style: { color: "var(--hv-cyan)", textDecoration: "none" }
        },
        "View Products",
        React.createElement(ArrowRight, { size: 13 })
      )
    )
  );
}

export default IndustryCard;
