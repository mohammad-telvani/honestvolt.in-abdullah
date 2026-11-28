// src/components/ProductGrid.js
// Responsive product grid with empty-state handler using pure JavaScript (React.createElement)

import React from "react";
import ProductCard from "./ProductCard.js";
import { SearchX, RotateCcw } from "lucide-react";

export function ProductGrid(props) {
  const { products = [], onResetFilters } = props;

  if (!products || products.length === 0) {
    return React.createElement(
      "div",
      { className: "text-center py-5 px-3 bg-light-surface rounded-3 border border-light-subtle my-3" },
      React.createElement(
        "div",
        {
          className: "d-inline-flex align-items-center justify-content-center rounded-circle bg-white text-muted mb-3 shadow-sm",
          style: { width: "64px", height: "64px" }
        },
        React.createElement(SearchX, { size: 32 })
      ),
      React.createElement(
        "h3",
        { className: "h5 fw-bold text-navy mb-2" },
        "No matching industrial products found"
      ),
      React.createElement(
        "p",
        { className: "text-muted small mb-4", style: { maxWidth: "420px", margin: "0 auto" } },
        "We could not find products matching your search criteria. Please try another keyword or reset the category filters."
      ),
      onResetFilters &&
        React.createElement(
          "button",
          {
            onClick: onResetFilters,
            className: "hv-btn hv-btn-primary hv-btn-sm"
          },
          React.createElement(RotateCcw, { size: 16 }),
          React.createElement("span", null, "Clear Filters & Show All")
        )
    );
  }

  return React.createElement(
    "div",
    { className: "row g-4" },
    products.map((product) =>
      React.createElement(
        "div",
        {
          key: product.id,
          className: "col-12 col-md-6 col-lg-4"
        },
        React.createElement(ProductCard, { product })
      )
    )
  );
}

export default ProductGrid;
