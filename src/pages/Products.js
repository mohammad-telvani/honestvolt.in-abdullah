// src/pages/Products.js
// Complete Industrial Product Catalogue with filtering and search using pure JavaScript (React.createElement)

import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal } from "lucide-react";
import Breadcrumb from "../components/Breadcrumb.js";
import SectionHeading from "../components/SectionHeading.js";
import SearchBar from "../components/SearchBar.js";
import ProductFilter from "../components/ProductFilter.js";
import ProductGrid from "../components/ProductGrid.js";
import CTASection from "../components/CTASection.js";
import useProducts from "../hooks/useProducts.js";
import companyData from "../data/company.js";
import useCategories from "../hooks/useCategories.js";


export function Products() {
  const { categories } = useCategories();
  const { products, loading, error } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category") || "all";

  const [activeCategory, setActiveCategory] = useState(categoryParam);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    document.title = `Products Catalogue | ${companyData.name} â€” Switchgear, Automation & Motors`;
    window.scrollTo(0, 0);
  }, []);

  // Synchronize state with URL parameters
  useEffect(() => {
    setActiveCategory(categoryParam);
  }, [categoryParam]);

  const handleCategorySelect = (slug) => {
    setActiveCategory(slug);
    if (slug === "all") {
      searchParams.delete("category");
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: slug });
    }
    setMobileFilterOpen(false);
  };

  const handleResetFilters = () => {
    setActiveCategory("all");
    setSearchQuery("");
    searchParams.delete("category");
    setSearchParams(searchParams);
  };

  // Compute category counts
  const categoryCounts = useMemo(() => {
    const counts = {};
    categories.forEach((c) => {
      counts[c.slug] = products.filter((p) => p.category === c.slug).length;
    });
    return counts;
  }, [products, categories]);

  // Filtered products list
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "all" || product.category === activeCategory;

      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase().trim();
      const matchName = product.name.toLowerCase().includes(q);
      const matchDesc = product.shortDescription.toLowerCase().includes(q);
      const matchCategory = product.categoryName.toLowerCase().includes(q);
      const matchFeatures = product.features && product.features.some(f => f.toLowerCase().includes(q));

      return matchName || matchDesc || matchCategory || matchFeatures;
    });
  }, [activeCategory, searchQuery, products]);

  const currentCategoryObj = categories.find((c) => c.slug === activeCategory);
  const categoryTitle = currentCategoryObj ? currentCategoryObj.name : "All Industrial Products";

  return React.createElement(
    "div",
    { className: "products-page" },

    // Breadcrumbs
    React.createElement(Breadcrumb, {
      items: [
        { label: "Products", to: "/products" },
        ...(activeCategory !== "all" && currentCategoryObj
          ? [{ label: currentCategoryObj.name, to: `/products?category=${activeCategory}` }]
          : [])
      ]
    }),

    // Page Header
    React.createElement(
      "section",
      { className: "py-4 py-md-5 bg-light-surface border-bottom border-light-subtle" },
      React.createElement(
        "div",
        { className: "container" },
        React.createElement(SectionHeading, {
          badge: "Full Industrial Catalogue",
          title: "Industrial Products & Automation Solutions",
          description: "Discover our complete range of electrical switchgear, automation equipment, motors, power solutions, and industrial components.",
          centered: false
        }),
        // Search & Filter summary row
        React.createElement(
          "div",
          { className: "row g-3 align-items-center mt-2" },
          React.createElement(
            "div",
            { className: "col-12 col-md-8 col-lg-6" },
            React.createElement(SearchBar, {
              searchQuery: searchQuery,
              onSearchChange: setSearchQuery,
              placeholder: "Search products (e.g., Contactor, ACB, MCB, MCCB, PLC, Drive, Motor...)"
            })
          ),
          React.createElement(
            "div",
            { className: "col-12 col-md-4 col-lg-6 d-flex align-items-center justify-content-md-end gap-2" },
            // Mobile Filter Drawer Toggle
            React.createElement(
              "button",
              {
                onClick: () => setMobileFilterOpen(!mobileFilterOpen),
                className: "btn btn-outline-primary d-lg-none d-inline-flex align-items-center gap-2"
              },
              React.createElement(SlidersHorizontal, { size: 16 }),
              React.createElement("span", null, "Filter by Category")
            ),
            React.createElement(
              "span",
              { className: "text-muted small" },
              `Showing `,
              React.createElement("strong", { className: "text-navy" }, filteredProducts.length),
              ` of ${products.length} items`
            )
          )
        )
      )
    ),

    // Catalogue Section (Sidebar + Grid)
    React.createElement(
      "section",
      { className: "py-5" },
      React.createElement(
        "div",
        { className: "container" },
        React.createElement(
          "div",
          { className: "row g-4" },
          // Sidebar Filter (Desktop)
          React.createElement(
            "div",
            { className: `col-12 col-lg-3 ${mobileFilterOpen ? "d-block" : "d-none d-lg-block"}` },
            React.createElement(ProductFilter, {
              categories: categories,
              activeCategory: activeCategory,
              onSelectCategory: handleCategorySelect,
              categoryCounts: categoryCounts,
              totalProductsCount: products.length
            }),
            // B2B Procurement Help Card in Sidebar
            React.createElement(
              "div",
              { className: "mt-4 p-4 rounded-3 bg-navy text-white shadow-sm" },
              React.createElement("h4", { className: "h6 fw-bold text-white mb-2" }, "Need a Custom Bill of Materials?"),
              React.createElement(
                "p",
                { className: "small text-light opacity-75 mb-3" },
                "Send your single-line diagram (SLD) or equipment list directly to our engineering desk for immediate quote consolidation."
              ),
              React.createElement(
                "a",
                {
                  href: "/contact",
                  className: "hv-btn hv-btn-sm hv-btn-primary w-100 justify-content-center"
                },
                "Submit Requirements"
              )
            )
          ),

          // Main Product Listing Grid (Right Column)
          React.createElement(
            "div",
            { className: "col-12 col-lg-9" },
            // Active Filter Pill indicator if filtered
            (activeCategory !== "all" || searchQuery) &&
            React.createElement(
              "div",
              { className: "d-flex align-items-center justify-content-between p-3 bg-light-surface rounded-2 border border-light-subtle mb-4" },
              React.createElement(
                "div",
                { className: "d-flex align-items-center flex-wrap gap-2 small" },
                React.createElement("span", { className: "text-muted fw-bold" }, "Active Filters:"),
                activeCategory !== "all" &&
                React.createElement(
                  "span",
                  { className: "badge bg-white text-navy border px-2 py-1 d-inline-flex align-items-center gap-1" },
                  `Category: ${categoryTitle}`,
                  React.createElement(
                    "button",
                    {
                      onClick: () => handleCategorySelect("all"),
                      className: "btn btn-link btn-sm p-0 text-muted ms-1 text-decoration-none",
                      style: { lineHeight: 1 }
                    },
                    "Ã—"
                  )
                ),
                searchQuery &&
                React.createElement(
                  "span",
                  { className: "badge bg-white text-navy border px-2 py-1 d-inline-flex align-items-center gap-1" },
                  `Search: "${searchQuery}"`,
                  React.createElement(
                    "button",
                    {
                      onClick: () => setSearchQuery(""),
                      className: "btn btn-link btn-sm p-0 text-muted ms-1 text-decoration-none",
                      style: { lineHeight: 1 }
                    },
                    "Ã—"
                  )
                )
              ),
              React.createElement(
                "button",
                {
                  onClick: handleResetFilters,
                  className: "btn btn-link btn-sm text-primary-blue p-0 text-decoration-none small fw-semibold"
                },
                "Reset All"
              )
            ),

            // Product Grid
            loading
              ? React.createElement("p", null, "Loading products...")
              : error
                ? React.createElement("p", {
                  className: "text-danger"
                }, "Unable to load catalogue. Please refresh.")
                : React.createElement(ProductGrid, {
                  products: filteredProducts,
                  onResetFilters: handleResetFilters
                })
          )
        )
      )
    ),

    // CTA Section
    React.createElement(CTASection, null)
  );
}

export default Products;

