// src/components/SectionHeading.js
// Reusable section header component using pure JavaScript (React.createElement)

import React from "react";

export function SectionHeading(props) {
  const {
    badge,
    title,
    description,
    centered = true,
    light = false,
    className = ""
  } = props;

  const children = [];

  if (badge) {
    children.push(
      React.createElement(
        "div",
        { key: "badge", className: "mb-2" },
        React.createElement(
          "span",
          { className: light ? "hv-badge-orange" : "hv-badge-blue" },
          badge
        )
      )
    );
  }

  if (title) {
    children.push(
      React.createElement(
        "h2",
        {
          key: "title",
          className: `h1 fw-bold ${light ? "text-white" : "text-navy"} mb-3`,
          style: { letterSpacing: "-0.01em" }
        },
        title
      )
    );
  }

  if (description) {
    children.push(
      React.createElement(
        "p",
        {
          key: "desc",
          className: `lead ${light ? "text-light opacity-75" : "text-muted-custom"} mb-0`,
          style: { maxWidth: centered ? "680px" : "100%", margin: centered ? "0 auto" : "0" }
        },
        description
      )
    );
  }

  return React.createElement(
    "div",
    {
      className: `section-heading ${centered ? "text-center" : "text-start"} mb-5 ${className}`
    },
    children
  );
}

export default SectionHeading;
