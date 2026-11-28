// src/components/SearchBar.js
// Real-time product search component using pure JavaScript (React.createElement)

import React from "react";
import { Search, X } from "lucide-react";

export function SearchBar(props) {
  const { searchQuery = "", onSearchChange, placeholder = "Search Contactor, ACB, MCB, MCCB, PLC, AC Drive..." } = props;

  return React.createElement(
    "div",
    { className: "hv-search-container" },
    React.createElement(Search, {
      size: 18,
      className: "hv-search-icon"
    }),
    React.createElement("input", {
      type: "text",
      value: searchQuery,
      onChange: (e) => onSearchChange(e.target.value),
      placeholder: placeholder,
      className: "hv-search-input",
      "aria-label": "Search products"
    }),
    searchQuery &&
      React.createElement(
        "button",
        {
          type: "button",
          onClick: () => onSearchChange(""),
          className: "hv-search-clear",
          "aria-label": "Clear search input"
        },
        React.createElement(X, { size: 16 })
      )
  );
}

export default SearchBar;
