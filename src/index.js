// src/index.js
// React application entry point using pure JavaScript (React.createElement)

import React from "react";
import ReactDOM from "react-dom/client";

// Bootstrap 5 Styles
import "bootstrap/dist/css/bootstrap.min.css";

// HONESTVOLT Custom Theme & Responsive Styles
import "./styles/global.css";
import "./styles/responsive.css";

import App from "./App.js";

const rootElement = document.getElementById("root");
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    React.createElement(
      React.StrictMode,
      null,
      React.createElement(App, null)
    )
  );
}
