// src/pages/Home.js
// Corporate Homepage component using pure JavaScript (React.createElement)

import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Cpu, Zap, Headphones } from "lucide-react";
import Hero from "../components/Hero.js";
import SectionHeading from "../components/SectionHeading.js";
import CategoryCard from "../components/CategoryCard.js";
import ProductCard from "../components/ProductCard.js";
import FeatureCard from "../components/FeatureCard.js";
import IndustryCard from "../components/IndustryCard.js";
import CTASection from "../components/CTASection.js";
import BrandMarquee from "../components/BrandMarquee.js";

import companyData from "../data/company.js";
import useCategories from "../hooks/useCategories.js";
import products from "../data/products.js";

export function Home() {
  const { categories } = useCategories();
  useEffect(() => {
    document.title = `${companyData.name} | ${companyData.tagline} â€” Industrial Electrical & Automation`;
    window.scrollTo(0, 0);
  }, []);

  // Filter the 8 featured products specified in prompt (Section 5.D)
  const featuredProductSlugs = [
    "industrial-contactor",
    "air-circuit-breaker-acb",
    "programmable-logic-controller-plc",
    "variable-frequency-ac-drive",
    "digital-panel-meter",
    "industrial-electric-motor",
    "mpcb-motor-protection-circuit-breaker",
    "change-over-switch"
  ];

  const featuredProducts = products.filter((p) =>
    featuredProductSlugs.includes(p.slug) || p.featured
  );

  return React.createElement(
    "div",
    { className: "home-page" },

    // SECTION A: HERO SECTION
    React.createElement(Hero, null),

    // SECTION B: COMPANY HIGHLIGHTS BAR
    React.createElement(
      "section",
      { className: "hv-highlights-bar" },
      React.createElement(
        "div",
        { className: "container" },
        React.createElement(
          "div",
          { className: "row g-3" },
          companyData.highlights.map((item, index) => {
            let IconComponent = ShieldCheck;
            if (item.id === "automation") IconComponent = Cpu;
            if (item.id === "motors") IconComponent = Zap;
            if (item.id === "support") IconComponent = Headphones;

            return React.createElement(
              "div",
              { key: item.id || index, className: "col-12 col-sm-6 col-lg-3" },
              React.createElement(
                "div",
                { className: "hv-highlight-item" },
                React.createElement(
                  "div",
                  { className: "hv-highlight-icon-box" },
                  React.createElement(IconComponent, { size: 24 })
                ),
                React.createElement(
                  "div",
                  null,
                  React.createElement("h3", { className: "hv-highlight-title" }, item.title),
                  React.createElement("p", { className: "hv-highlight-desc" }, item.description)
                )
              )
            );
          })
        )
      )
    ),

    // SECTION B2: BRAND MARQUEE
    React.createElement(BrandMarquee, null),

    // SECTION C: PRODUCT CATEGORIES
    React.createElement(
      "section",
      { className: "py-5 my-3 bg-light-surface" },
      React.createElement(
        "div",
        { className: "container py-3" },
        React.createElement(SectionHeading, {
          badge: "Industrial Solutions",
          title: "Explore Our Product Categories",
          description: "Complete industrial electrical and automation solutions under one roof."
        }),
        React.createElement(
          "div",
          { className: "row g-4" },
          categories.map((cat) =>
            React.createElement(
              "div",
              { key: cat.id, className: "col-12 col-md-6 col-lg-3" },
              React.createElement(CategoryCard, { category: cat })
            )
          )
        )
      )
    ),

    // SECTION D: FEATURED PRODUCTS
    React.createElement(
      "section",
      { className: "py-5" },
      React.createElement(
        "div",
        { className: "container py-3" },
        React.createElement(SectionHeading, {
          badge: "Engineered For Reliability",
          title: "Featured Industrial Products",
          description: "Explore our selection of industrial electrical and automation products."
        }),
        React.createElement(
          "div",
          { className: "row g-4" },
          featuredProducts.map((prod) =>
            React.createElement(
              "div",
              { key: prod.id, className: "col-12 col-sm-6 col-lg-3" },
              React.createElement(ProductCard, { product: prod })
            )
          )
        ),
        React.createElement(
          "div",
          { className: "text-center mt-5" },
          React.createElement(
            Link,
            { to: "/products", className: "hv-btn hv-btn-navy hv-btn-lg" },
            React.createElement("span", null, "View All 29+ Products in Catalogue"),
            React.createElement(ArrowRight, { size: 18 })
          )
        )
      )
    ),

    // SECTION E: WHY CHOOSE HONESTVOLT?
    React.createElement(
      "section",
      { className: "py-5 bg-light-surface" },
      React.createElement(
        "div",
        { className: "container py-3" },
        React.createElement(SectionHeading, {
          badge: "Our Operational Standard",
          title: "Why Choose HONESTVOLT?",
          description: "Built on engineering expertise, genuine industrial product sourcing, and prompt commercial responsiveness."
        }),
        React.createElement(
          "div",
          { className: "row g-4" },
          companyData.benefits.map((benefit, index) =>
            React.createElement(
              "div",
              { key: benefit.id, className: "col-12 col-sm-6 col-lg-3" },
              React.createElement(FeatureCard, {
                title: benefit.title,
                description: benefit.description,
                stepNumber: index + 1,
                iconName: benefit.id.replace("benefit-", "")
              })
            )
          )
        )
      )
    ),

    // SECTION F: INDUSTRIES WE SERVE
    React.createElement(
      "section",
      { className: "py-5" },
      React.createElement(
        "div",
        { className: "container py-3" },
        React.createElement(SectionHeading, {
          badge: "Application Sectors",
          title: "Industries We Serve",
          description: "Powering critical applications across manufacturing, commercial utilities, and process industries."
        }),
        React.createElement(
          "div",
          { className: "row g-4" },
          companyData.industries.map((ind) =>
            React.createElement(
              "div",
              { key: ind.id, className: "col-12 col-md-6 col-lg-4" },
              React.createElement(IndustryCard, {
                name: ind.name,
                description: ind.description,
                image: ind.image
              })
            )
          )
        )
      )
    ),

    // SECTION G: CTA SECTION
    React.createElement(CTASection, null)
  );
}

export default Home;

