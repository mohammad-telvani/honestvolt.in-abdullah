// src/components/ProductFilter.js
// Category filter sidebar and mobile dropdown using pure JavaScript (React.createElement)

import React from "react";
import { Filter, Layers, X } from "lucide-react";

export function ProductFilter(props) {
  const {
    categories = [],
    activeCategory = "all",
    onSelectCategory,
    categoryCounts = {},
    totalProductsCount = 0
  } = props;

  return React.createElement(
    "div",
    { className: "hv-sidebar-box" },
    React.createElement(
      "div",
      { className: "d-flex align-items-center justify-content-between mb-3 pb-2 border-bottom border-light-subtle" },
      React.createElement(
        "div",
        { className: "d-flex align-items-center gap-2" },
        React.createElement(Filter, { size: 18, className: "text-primary-blue" }),
        React.createElement("h3", { className: "h6 fw-bold text-navy mb-0" }, "Categories")
      ),
      activeCategory !== "all" &&
        React.createElement(
          "button",
          {
            onClick: () => onSelectCategory("all"),
            className: "btn btn-link btn-sm p-0 text-decoration-none text-muted small d-inline-flex align-items-center gap-1",
            title: "Clear selected category filter"
          },
          React.createElement(X, { size: 14 }),
          React.createElement("span", null, "Clear")
        )
    ),
    // All Products Button
    React.createElement(
      "button",
      {
        onClick: () => onSelectCategory("all"),
        className: `hv-filter-item ${activeCategory === "all" ? "active" : ""}`
      },
      React.createElement(
        "span",
        { className: "d-flex align-items-center gap-2" },
        React.createElement(Layers, { size: 16 }),
        React.createElement("span", null, "All Products")
      ),
      React.createElement("span", { className: "hv-filter-badge" }, totalProductsCount)
    ),
    // Specific Categories
    categories.map((cat) => {
      const isActive = activeCategory === cat.slug;
      const count = categoryCounts[cat.slug] || cat.productCount || 0;

      return React.createElement(
        "button",
        {
          key: cat.id,
          onClick: () => onSelectCategory(cat.slug),
          className: `hv-filter-item ${isActive ? "active" : ""}`
        },
        React.createElement("span", null, cat.name),
        React.createElement("span", { className: "hv-filter-badge" }, count)
      );
    })
  );
}

export default ProductFilter;
