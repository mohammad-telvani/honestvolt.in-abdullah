// src/components/BrandMarquee.js
// Industrial partner & product brands marquee section using pure JavaScript (React.createElement)

import React from "react";

// Clean vector brand logo badges for major industrial electrical & automation brands
const BRANDS = [
  {
    id: "abb",
    name: "ABB",
    subtitle: "Switchgear & Drives",
    color: "#FF000F",
    svg: React.createElement(
      "svg",
      { width: 92, height: 34, viewBox: "0 0 120 44", fill: "none", "aria-label": "ABB" },
      React.createElement("text", {
        x: "60",
        y: "32",
        textAnchor: "middle",
        fill: "#FF000F",
        fontFamily: "Arial Black, Impact, sans-serif",
        fontWeight: "900",
        fontSize: "34",
        letterSpacing: "2"
      }, "ABB")
    )
  },
  {
    id: "schneider",
    name: "Schneider Electric",
    subtitle: "Automation & Control",
    color: "#3DCD58",
    svg: React.createElement(
      "svg",
      { width: 148, height: 36, viewBox: "0 0 180 44", fill: "none", "aria-label": "Schneider Electric" },
      React.createElement("text", {
        x: "90",
        y: "24",
        textAnchor: "middle",
        fill: "#3DCD58",
        fontFamily: "Inter, Arial, sans-serif",
        fontWeight: "800",
        fontSize: "21",
        letterSpacing: "-0.3"
      }, "Schneider"),
      React.createElement("text", {
        x: "90",
        y: "38",
        textAnchor: "middle",
        fill: "#102D50",
        fontFamily: "Inter, Arial, sans-serif",
        fontWeight: "600",
        fontSize: "12",
        letterSpacing: "1.5"
      }, "ELECTRIC")
    )
  },
  {
    id: "siemens",
    name: "SIEMENS",
    subtitle: "PLC & Industrial Systems",
    color: "#009999",
    svg: React.createElement(
      "svg",
      { width: 132, height: 34, viewBox: "0 0 160 44", fill: "none", "aria-label": "SIEMENS" },
      React.createElement("text", {
        x: "80",
        y: "30",
        textAnchor: "middle",
        fill: "#009999",
        fontFamily: "Inter, Arial, sans-serif",
        fontWeight: "900",
        fontSize: "24",
        letterSpacing: "2.5"
      }, "SIEMENS")
    )
  },
  {
    id: "eaton",
    name: "EATON",
    subtitle: "Power Management",
    color: "#005EB8",
    svg: React.createElement(
      "svg",
      { width: 118, height: 34, viewBox: "0 0 140 44", fill: "none", "aria-label": "EATON" },
      React.createElement("text", {
        x: "70",
        y: "30",
        textAnchor: "middle",
        fill: "#005EB8",
        fontFamily: "Arial Black, Inter, sans-serif",
        fontWeight: "900",
        fontSize: "26",
        letterSpacing: "1.5"
      }, "EATON")
    )
  },
  {
    id: "mitsubishi",
    name: "MITSUBISHI ELECTRIC",
    subtitle: "Factory Automation",
    color: "#E60012",
    svg: React.createElement(
      "svg",
      { width: 155, height: 36, viewBox: "0 0 190 44", fill: "none", "aria-label": "Mitsubishi Electric" },
      React.createElement("polygon", { points: "22,8 28,18 22,28 16,18", fill: "#E60012" }),
      React.createElement("polygon", { points: "16,28 22,28 16,38 10,28", fill: "#E60012" }),
      React.createElement("polygon", { points: "28,28 22,28 28,38 34,28", fill: "#E60012" }),
      React.createElement("text", {
        x: "112",
        y: "23",
        textAnchor: "middle",
        fill: "#102D50",
        fontFamily: "Inter, Arial, sans-serif",
        fontWeight: "800",
        fontSize: "15",
        letterSpacing: "0.8"
      }, "MITSUBISHI"),
      React.createElement("text", {
        x: "112",
        y: "36",
        textAnchor: "middle",
        fill: "#64748B",
        fontFamily: "Inter, Arial, sans-serif",
        fontWeight: "700",
        fontSize: "10.5",
        letterSpacing: "2"
      }, "ELECTRIC")
    )
  },
  {
    id: "omron",
    name: "OMRON",
    subtitle: "Sensors & Safety Relays",
    color: "#0072BC",
    svg: React.createElement(
      "svg",
      { width: 120, height: 34, viewBox: "0 0 144 44", fill: "none", "aria-label": "OMRON" },
      React.createElement("text", {
        x: "72",
        y: "30",
        textAnchor: "middle",
        fill: "#0072BC",
        fontFamily: "Inter, Arial, sans-serif",
        fontWeight: "900",
        fontSize: "25",
        letterSpacing: "2"
      }, "OMRON")
    )
  },
  {
    id: "delta",
    name: "DELTA",
    subtitle: "VFD Drives & HMIs",
    color: "#0085C3",
    svg: React.createElement(
      "svg",
      { width: 120, height: 34, viewBox: "0 0 144 44", fill: "none", "aria-label": "DELTA" },
      React.createElement("polygon", { points: "24,10 36,32 12,32", fill: "#0085C3" }),
      React.createElement("polygon", { points: "24,17 30,29 18,29", fill: "#FFFFFF" }),
      React.createElement("text", {
        x: "90",
        y: "30",
        textAnchor: "middle",
        fill: "#0085C3",
        fontFamily: "Inter, Arial, sans-serif",
        fontWeight: "800",
        fontSize: "24",
        letterSpacing: "1.5"
      }, "DELTA")
    )
  },
  {
    id: "lnt",
    name: "L&T Switchgear",
    subtitle: "Electrical & Automation",
    color: "#004B87",
    svg: React.createElement(
      "svg",
      { width: 145, height: 36, viewBox: "0 0 175 44", fill: "none", "aria-label": "L&T Switchgear" },
      React.createElement("circle", { cx: "24", cy: "22", r: "14", fill: "#004B87" }),
      React.createElement("text", {
        x: "24",
        y: "27",
        textAnchor: "middle",
        fill: "#FFFFFF",
        fontFamily: "Inter, Arial, sans-serif",
        fontWeight: "900",
        fontSize: "13"
      }, "L&T"),
      React.createElement("text", {
        x: "106",
        y: "27",
        textAnchor: "middle",
        fill: "#102D50",
        fontFamily: "Inter, Arial, sans-serif",
        fontWeight: "800",
        fontSize: "16",
        letterSpacing: "0.5"
      }, "SWITCHGEAR")
    )
  },
  {
    id: "allen-bradley",
    name: "Allen-Bradley",
    subtitle: "Rockwell Automation",
    color: "#D31245",
    svg: React.createElement(
      "svg",
      { width: 148, height: 36, viewBox: "0 0 180 44", fill: "none", "aria-label": "Allen-Bradley" },
      React.createElement("rect", { x: "6", y: "8", width: "26", height: "28", rx: "4", fill: "#D31245" }),
      React.createElement("text", {
        x: "19",
        y: "27",
        textAnchor: "middle",
        fill: "#FFFFFF",
        fontFamily: "Inter, Arial, sans-serif",
        fontWeight: "900",
        fontSize: "13"
      }, "AB"),
      React.createElement("text", {
        x: "108",
        y: "27",
        textAnchor: "middle",
        fill: "#1E293B",
        fontFamily: "Inter, Arial, sans-serif",
        fontWeight: "800",
        fontSize: "16"
      }, "Allen-Bradley")
    )
  },
  {
    id: "danfoss",
    name: "Danfoss",
    subtitle: "Drives & Pressure Control",
    color: "#E30613",
    svg: React.createElement(
      "svg",
      { width: 126, height: 34, viewBox: "0 0 150 44", fill: "none", "aria-label": "Danfoss" },
      React.createElement("text", {
        x: "75",
        y: "30",
        textAnchor: "middle",
        fill: "#E30613",
        fontFamily: "Georgia, serif",
        fontStyle: "italic",
        fontWeight: "700",
        fontSize: "26"
      }, "Danfoss")
    )
  }
];

export function BrandMarquee() {
  const renderBrandCard = (brand, keyPrefix) =>
    React.createElement(
      "div",
      {
        key: `${keyPrefix}-${brand.id}`,
        className: "hv-brand-marquee-item",
        title: `${brand.name} — ${brand.subtitle}`
      },
      React.createElement("div", { className: "hv-brand-logo-box" }, brand.svg),
      React.createElement("span", { className: "hv-brand-sub" }, brand.subtitle)
    );

  return React.createElement(
    "section",
    { className: "hv-brand-marquee-section", "aria-label": "Industrial Brands We Supply" },
    React.createElement(
      "div",
      { className: "container mb-3" },
      React.createElement(
        "div",
        { className: "d-flex flex-column flex-md-row align-items-center justify-content-between gap-2 text-center text-md-start" },
        React.createElement(
          "div",
          null,
          React.createElement(
            "span",
            { className: "hv-badge-blue mb-1" },
            "Global Industrial Brands"
          ),
          React.createElement(
            "h2",
            { className: "h5 fw-bold text-navy mb-0" },
            "Leading Automation, Switchgear & Machinery Brands We Supply"
          )
        ),
        React.createElement(
          "span",
          { className: "small text-muted-custom" },
          "Genuine OEM Products • Prompt B2B Quotations"
        )
      )
    ),
    React.createElement(
      "div",
      { className: "hv-marquee-wrapper" },
      React.createElement(
        "div",
        { className: "hv-marquee-track" },
        BRANDS.map((b) => renderBrandCard(b, "set1")),
        BRANDS.map((b) => renderBrandCard(b, "set2"))
      )
    )
  );
}

export default BrandMarquee;
