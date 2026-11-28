import SEO from "./components/SEO.js";
import PublicAdvertisements from "./components/PublicAdvertisements.js";
import AdminDashboard from "./admin/Dashboard.js";
// src/App.js
// Main Application Router & Shell using pure JavaScript (React.createElement)

import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar.js";
import Footer from "./components/Footer.js";
import WhatsAppButton from "./components/WhatsAppButton.js";

import Home from "./pages/Home.js";
import Products from "./pages/Products.js";
import ProductDetails from "./pages/ProductDetails.js";
import Certifications from "./pages/Certifications.js";
import About from "./pages/About.js";
import Contact from "./pages/Contact.js";

// Helper component to scroll window to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function PublicWebsite() {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(SEO, null),
    React.createElement(ScrollToTop, null),
    React.createElement(
      "div",
      { className: "d-flex flex-column min-vh-100" },
      // Sticky Navigation
      React.createElement(PublicAdvertisements, { placement: "announcement" }),
React.createElement(Navbar, null),
React.createElement(PublicAdvertisements, { placement: "homepage" }),
React.createElement(PublicAdvertisements, { placement: "products" }),
      // Main Routed Content
      React.createElement(
        "main",
        { className: "flex-grow-1" },
        React.createElement(
          Routes,
          null,
          React.createElement(Route, { path: "/", element: React.createElement(Home, null) }),
          React.createElement(Route, { path: "/products", element: React.createElement(Products, null) }),
          React.createElement(Route, { path: "/products/:slug", element: React.createElement(ProductDetails, null) }),
          React.createElement(Route, { path: "/certifications", element: React.createElement(Certifications, null) }),
          React.createElement(Route, { path: "/about", element: React.createElement(About, null) }),
          React.createElement(Route, { path: "/contact", element: React.createElement(Contact, null) }),
          // Fallback route
          React.createElement(Route, { path: "*", element: React.createElement(Home, null) })
        )
      ),
      // Global Footer
      React.createElement(Footer, null),
      // Persistent Floating WhatsApp Action
      React.createElement(PublicAdvertisements, { placement: "popup" }),
React.createElement(WhatsAppButton, null)
    )
  );
}

export function App() {
  return React.createElement(
    BrowserRouter,
    null,
    React.createElement(
      Routes,
      null,
      React.createElement(Route, {
        path: "/admin/*",
        element: React.createElement(AdminDashboard, null)
      }),
      React.createElement(Route, {
        path: "/*",
        element: React.createElement(PublicWebsite, null)
      })
    )
  );
}

export default App;


