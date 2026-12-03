// src/components/Navbar.js
// Header and navigation bar component using pure JavaScript (React.createElement)

import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Mail, MapPin, Search, Menu, X, ChevronDown, MessageCircle, ShieldAlert, Cpu, Zap, Gauge } from "lucide-react";
import companyData from "../data/company.js";
import useCategories from "../hooks/useCategories.js";
import { openWhatsApp, getGeneralEnquiryMessage } from "../utils/whatsapp.js";

export function Navbar() {
  const { categories } = useCategories();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleWhatsAppQuote = (e) => {
    e.preventDefault();
    openWhatsApp(getGeneralEnquiryMessage());
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setProductsDropdownOpen(false);
  };

  const getCategoryIcon = (slug) => {
    switch (slug) {
      case "switchgear-protection":
        return React.createElement(ShieldAlert, { size: 16, className: "text-primary-blue mt-1" });
      case "automation-control":
        return React.createElement(Cpu, { size: 16, className: "text-primary-blue mt-1" });
      case "motors-power":
        return React.createElement(Zap, { size: 16, className: "text-primary-blue mt-1" });
      case "measurement-sensing":
        return React.createElement(Gauge, { size: 16, className: "text-primary-blue mt-1" });
      default:
        return null;
    }
  };

  return React.createElement(
    "header",
    { className: "hv-navbar-container" },
    // Top Utility Bar
    React.createElement(
      "div",
      { className: "hv-topbar d-none d-lg-block" },
      React.createElement(
        "div",
        { className: "container d-flex align-items-center justify-content-between" },
        React.createElement(
          "div",
          { className: "d-flex align-items-center gap-4" },
          React.createElement(
            "span",
            { className: "d-flex align-items-center gap-2" },
            React.createElement(MapPin, { size: 13, className: "text-cyan" }),
            React.createElement("span", null, "Industrial Area, Phase II, India")
          ),
          React.createElement(
            "span",
            { className: "d-flex align-items-center gap-2" },
            React.createElement(Mail, { size: 13, className: "text-cyan" }),
            React.createElement("a", { href: `mailto:${companyData.email}` }, companyData.email)
          )
        ),
        React.createElement(
          "div",
          { className: "d-flex align-items-center gap-3" },
          React.createElement(
            "span",
            { className: "badge bg-white bg-opacity-10 text-white font-monospace", style: { fontSize: "0.72rem" } },
            companyData.slogan
          ),
          React.createElement(
            "a",
            {
              href: "#",
              onClick: handleWhatsAppQuote,
              className: "d-inline-flex align-items-center gap-1 text-white fw-semibold",
              title: "Direct WhatsApp Support"
            },
            React.createElement(MessageCircle, { size: 13, className: "text-success" }),
            React.createElement("span", null, "WhatsApp: " + companyData.whatsappNumber)
          )
        )
      )
    ),

    // Main Navbar
    React.createElement(
      "div",
      { className: "hv-navbar" },
      React.createElement(
        "div",
        { className: "container d-flex align-items-center justify-content-between" },
        // Logo
        React.createElement(
          Link,
          {
            to: "/",
            onClick: closeMobileMenu,
            className: "hv-logo-link"
          },
          React.createElement("img", {
            src: companyData.logo,
            alt: companyData.logoAlt,
            className: "hv-logo-img",
            style: { objectFit: "contain" }
          })
        ),

        // Desktop Navigation Links
        React.createElement(
          "nav",
          { className: "d-none d-lg-flex align-items-center gap-1" },
          React.createElement(
            NavLink,
            {
              to: "/",
              className: ({ isActive }) => `hv-nav-link ${isActive ? "active" : ""}`,
              end: true
            },
            "Home"
          ),
          // Products Dropdown
          React.createElement(
            "div",
            {
              className: "hv-nav-dropdown",
              onMouseEnter: () => setProductsDropdownOpen(true),
              onMouseLeave: () => setProductsDropdownOpen(false)
            },
            React.createElement(
              NavLink,
              {
                to: "/products",
                className: ({ isActive }) => `hv-nav-link d-flex align-items-center gap-1 ${isActive ? "active" : ""}`
              },
              React.createElement("span", null, "Products"),
              React.createElement(ChevronDown, { size: 14 })
            ),
            React.createElement(
              "div",
              { className: `hv-dropdown-menu ${productsDropdownOpen ? "show" : ""}` },
              React.createElement(
                Link,
                {
                  to: "/products",
                  className: "hv-dropdown-item border-bottom pb-2 mb-2 fw-bold text-primary-blue",
                  onClick: () => setProductsDropdownOpen(false)
                },
                "View Complete Catalogue (29+ Items)"
              ),
              categories.map((cat) =>
                React.createElement(
                  Link,
                  {
                    key: cat.id,
                    to: `/products?category=${cat.slug}`,
                    className: "hv-dropdown-item",
                    onClick: () => setProductsDropdownOpen(false)
                  },
                  getCategoryIcon(cat.slug),
                  React.createElement(
                    "div",
                    null,
                    React.createElement("div", { className: "fw-bold small text-navy" }, cat.name),
                    React.createElement(
                      "div",
                      { className: "text-muted", style: { fontSize: "0.75rem" } },
                      `${cat.productCount} industrial components`
                    )
                  )
                )
              )
            )
          ),
          React.createElement(
            NavLink,
            {
              to: "/certifications",
              className: ({ isActive }) => `hv-nav-link ${isActive ? "active" : ""}`
            },
            "Certifications"
          ),
          React.createElement(
            NavLink,
            {
              to: "/about",
              className: ({ isActive }) => `hv-nav-link ${isActive ? "active" : ""}`
            },
            "About Us"
          ),
          React.createElement(
            NavLink,
            {
              to: "/contact",
              className: ({ isActive }) => `hv-nav-link ${isActive ? "active" : ""}`
            },
            "Contact Us"
          )
        ),

        // Right Action Items
        React.createElement(
          "div",
          { className: "d-flex align-items-center gap-2" },
          // Search Icon / Quick Filter Trigger
          React.createElement(
            "button",
            {
              onClick: () => navigate("/products"),
              className: "btn btn-light rounded-circle p-2 text-charcoal border-0",
              title: "Search Industrial Products",
              "aria-label": "Search"
            },
            React.createElement(Search, { size: 18 })
          ),
          // Get Quote Button
          React.createElement(
            "button",
            {
              onClick: handleWhatsAppQuote,
              className: "hv-btn hv-btn-whatsapp d-none d-sm-inline-flex",
              title: "Get Best Price on WhatsApp"
            },
            React.createElement(MessageCircle, { size: 16 }),
            React.createElement("span", null, "Get Quote")
          ),
          // Mobile Hamburger Button
          React.createElement(
            "button",
            {
              onClick: () => setMobileMenuOpen(!mobileMenuOpen),
              className: "btn btn-light d-lg-none p-2 border",
              "aria-label": "Toggle navigation menu"
            },
            mobileMenuOpen ? React.createElement(X, { size: 22 }) : React.createElement(Menu, { size: 22 })
          )
        )
      )
    ),

    // Mobile Menu Drawer
    React.createElement(
      "div",
      { className: `hv-nav-menu-collapse ${mobileMenuOpen ? "show" : ""}` },
      React.createElement(
        "div",
        { className: "d-flex flex-column gap-2" },
        React.createElement(
          NavLink,
          {
            to: "/",
            onClick: closeMobileMenu,
            className: ({ isActive }) => `hv-nav-link ${isActive ? "active" : ""}`,
            end: true
          },
          "Home"
        ),
        React.createElement(
          NavLink,
          {
            to: "/products",
            onClick: closeMobileMenu,
            className: ({ isActive }) => `hv-nav-link ${isActive ? "active" : ""}`
          },
          "Products Catalogue (All)"
        ),
        // Nested Categories in mobile view
        React.createElement(
          "div",
          { className: "ps-3 d-flex flex-column gap-1 my-1" },
          categories.map((cat) =>
            React.createElement(
              Link,
              {
                key: cat.id,
                to: `/products?category=${cat.slug}`,
                onClick: closeMobileMenu,
                className: "text-muted small py-1 d-block text-decoration-none"
              },
              `â€¢ ${cat.name}`
            )
          )
        ),
        React.createElement(
          NavLink,
          {
            to: "/certifications",
            onClick: closeMobileMenu,
            className: ({ isActive }) => `hv-nav-link ${isActive ? "active" : ""}`
          },
          "Certifications & Documentation"
        ),
        React.createElement(
          NavLink,
          {
            to: "/about",
            onClick: closeMobileMenu,
            className: ({ isActive }) => `hv-nav-link ${isActive ? "active" : ""}`
          },
          "About Us"
        ),
        React.createElement(
          NavLink,
          {
            to: "/contact",
            onClick: closeMobileMenu,
            className: ({ isActive }) => `hv-nav-link ${isActive ? "active" : ""}`
          },
          "Contact Us"
        ),
        // Mobile Quote Button
        React.createElement(
          "div",
          { className: "pt-3 border-top mt-2" },
          React.createElement(
            "button",
            {
              onClick: (e) => {
                closeMobileMenu();
                handleWhatsAppQuote(e);
              },
              className: "hv-btn hv-btn-whatsapp w-100 justify-content-center"
            },
            React.createElement(MessageCircle, { size: 18 }),
            React.createElement("span", null, "Get Quote on WhatsApp")
          )
        )
      )
    )
  );
}

export default Navbar;

