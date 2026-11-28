// src/components/FeatureCard.js
// Benefit and feature card component using pure JavaScript (React.createElement)

import React from "react";
import { ShieldCheck, Cpu, Zap, Headphones, CheckCircle2 } from "lucide-react";

export function FeatureCard(props) {
  const { title, description, iconName, stepNumber } = props;

  const renderIcon = () => {
    switch (iconName) {
      case "quality":
      case "ShieldCheck":
        return React.createElement(ShieldCheck, { size: 26 });
      case "automation":
      case "Cpu":
        return React.createElement(Cpu, { size: 26 });
      case "selection":
      case "Zap":
        return React.createElement(Zap, { size: 26 });
      case "support":
      case "Headphones":
        return React.createElement(Headphones, { size: 26 });
      default:
        return React.createElement(CheckCircle2, { size: 26 });
    }
  };

  return React.createElement(
    "div",
    { className: "hv-feature-card" },
    // Top row: icon + step number
    React.createElement(
      "div",
      { className: "d-flex align-items-center justify-content-between mb-3" },
      React.createElement(
        "div",
        { className: "hv-feature-icon" },
        renderIcon()
      ),
      stepNumber &&
        React.createElement(
          "span",
          {
            className: "fw-bold font-monospace opacity-25",
            style: { fontSize: "1.5rem", color: "var(--hv-navy)" }
          },
          "0" + stepNumber
        )
    ),
    React.createElement(
      "h3",
      { className: "h5 fw-bold text-navy mb-2" },
      title
    ),
    React.createElement(
      "p",
      { className: "small mb-0", style: { color: "var(--hv-text-muted)", lineHeight: "1.6" } },
      description
    )
  );
}

export default FeatureCard;
