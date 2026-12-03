import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const pages = {
  "/": {
    title: "HONESTVOLT | Industrial Automation & Electrical Machinery",
    description: "Explore industrial automation equipment, electrical switchgear, motors, drives and machinery at HONESTVOLT."
  },
  "/products": {
    title: "Industrial Electrical Products & Automation Catalogue | HONESTVOLT",
    description: "Explore PLC, HMI, circuit breakers, contactors, AC drives, servo drives, motors and industrial electrical products."
  },
  "/about": {
    title: "About HONESTVOLT | Automation & Machinery",
    description: "Learn about HONESTVOLT and its industrial automation, electrical equipment and machinery solutions."
  },
  "/certifications": {
    title: "Quality & Certifications | HONESTVOLT",
    description: "Explore HONESTVOLT quality and certification information."
  },
  "/contact": {
    title: "Contact HONESTVOLT | Product Quotations & Enquiries",
    description: "Contact HONESTVOLT for industrial electrical products, automation equipment and machinery quotations."
  }
};

function setMeta(attribute, name, content) {
  let tag = document.querySelector(`meta[${attribute}="${name}"]`);

  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, name);
    document.head.appendChild(tag);
  }

  tag.setAttribute("content", content);
}

export default function SEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const isProduct = /^\/products\/[^/]+$/.test(path);

    const page = pages[path] || (isProduct ? {
      title: "Industrial Product Details | HONESTVOLT",
      description: "Explore industrial product details and request a quotation from HONESTVOLT."
    } : {
      title: "Page Not Found | HONESTVOLT",
      description: "Explore the HONESTVOLT website."
    });

    const url = "https://honestvolt.in" + path;

    document.title = page.title;

    setMeta("name", "description", page.description);
    setMeta("name", "robots",
      pages[path] || isProduct ? "index, follow" : "noindex, follow"
    );

    setMeta("property", "og:title", page.title);
    setMeta("property", "og:description", page.description);
    setMeta("property", "og:url", url);
    setMeta("name", "twitter:title", page.title);
    setMeta("name", "twitter:description", page.description);

    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = url;
  }, [pathname]);

  return null;
}
