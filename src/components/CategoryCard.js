// src/components/CategoryCard.js
// Product category display card component using pure JavaScript (React.createElement)

import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ShieldCheck, Cpu, Zap, Gauge } from "lucide-react";

export function CategoryCard(props) {
  const { category } = props;
  const navigate = useNavigate();

  if (!category) return null;

  const renderIcon = () => {
    switch (category.icon) {
      case "ShieldAlert":
      case "ShieldCheck":
        return React.createElement(ShieldCheck, { size: 30 });
      case "Cpu":
        return React.createElement(Cpu, { size: 30 });
      case "Zap":
        return React.createElement(Zap, { size: 30 });
      case "Gauge":
        return React.createElement(Gauge, { size: 30 });
      default:
        return React.createElement(Zap, { size: 30 });
    }
  };

  const handleExplore = (e) => {
    e.preventDefault();
    navigate(`/products?category=${encodeURIComponent(category.slug)}`);
  };

  return React.createElement(
    "div",
    { className: "hv-card h-100" },
    React.createElement(
      "div",
      { className: "hv-card-img-wrap" },
      React.createElement("img", {
        src: category.image,
        alt: `${category.name} - HONESTVOLT Industrial Catalogue`,
        className: "hv-card-img",
        loading: "lazy"
      }),
      React.createElement(
        "div",
        { className: "hv-card-badge" },
        React.createElement(
          "span",
          { className: "hv-badge-orange" },
          `${category.productCount} Products`
        )
      )
    ),
    React.createElement(
      "div",
      { className: "hv-card-body" },
      React.createElement(
        "div",
        { className: "d-flex align-items-center gap-2 mb-2" },
        React.createElement(
          "div",
          { className: "text-primary-blue d-flex align-items-center" },
          renderIcon()
        ),
        React.createElement(
          "h3",
          { className: "h5 fw-bold text-navy mb-0" },
          category.name
        )
      ),
      React.createElement(
        "p",
        { className: "hv-card-text text-muted" },
        category.shortDescription
      ),
      // Key products preview list
      category.keyProducts &&
        React.createElement(
          "div",
          { className: "mb-3 py-2 border-top border-bottom border-light-subtle" },
          React.createElement(
            "div",
            { className: "text-muted small fw-bold mb-1 text-uppercase", style: { fontSize: "0.7rem", letterSpacing: "0.05em" } },
            "Includes Key Components:"
          ),
          React.createElement(
            "div",
            { className: "d-flex flex-wrap gap-1" },
            category.keyProducts.slice(0, 4).map((item, idx) =>
              React.createElement(
                "span",
                {
                  key: idx,
                  className: "badge bg-light text-secondary border font-monospace fw-normal",
                  style: { fontSize: "0.72rem" }
                },
                item
              )
            ),
            category.keyProducts.length > 4 &&
              React.createElement(
                "span",
                { className: "badge bg-light text-primary-blue border font-monospace", style: { fontSize: "0.72rem" } },
                `+${category.keyProducts.length - 4} more`
              )
          )
        ),
      React.createElement(
        "div",
        { className: "hv-card-footer mt-auto" },
        React.createElement(
          "button",
          {
            onClick: handleExplore,
            className: "hv-btn hv-btn-primary w-100"
          },
          React.createElement("span", null, "Explore Category"),
          React.createElement(ArrowRight, { size: 16 })
        )
      )
    )
  );
}

export default CategoryCard;
