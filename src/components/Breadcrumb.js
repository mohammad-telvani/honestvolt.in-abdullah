// src/components/Breadcrumb.js
// Breadcrumb navigation component using pure JavaScript (React.createElement)

import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

export function Breadcrumb(props) {
  const { items = [] } = props;

  return React.createElement(
    "nav",
    {
      "aria-label": "breadcrumb",
      className: "hv-breadcrumb-bar"
    },
    React.createElement(
      "div",
      { className: "container" },
      React.createElement(
        "ol",
        { className: "hv-breadcrumb-list" },
        React.createElement(
          "li",
          { className: "hv-breadcrumb-item" },
          React.createElement(
            Link,
            { to: "/", className: "d-inline-flex align-items-center gap-1" },
            React.createElement(Home, { size: 14 }),
            React.createElement("span", null, "Home")
          )
        ),
        items.map((item, index) => {
          const isLast = index === items.length - 1;
          return React.createElement(
            React.Fragment,
            { key: index },
            React.createElement(
              "li",
              { className: "d-flex align-items-center text-muted" },
              React.createElement(ChevronRight, { size: 14 })
            ),
            React.createElement(
              "li",
              {
                className: `hv-breadcrumb-item ${isLast ? "active" : ""}`,
                "aria-current": isLast ? "page" : undefined
              },
              isLast || !item.to
                ? React.createElement("span", null, item.label)
                : React.createElement(Link, { to: item.to }, item.label)
            )
          );
        })
      )
    )
  );
}

export default Breadcrumb;
