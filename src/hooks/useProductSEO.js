import { useEffect } from "react";

export default function useProductSEO(product, loading, error) {
  useEffect(() => {
    if (loading) return;

    function setMeta(attribute, name, content) {
      let tag = document.querySelector(
        `meta[${attribute}="${name}"]`
      );

      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attribute, name);
        document.head.appendChild(tag);
      }

      tag.setAttribute("content", content);
    }

    if (!product || error) {
      document.title = "Product Unavailable | HONESTVOLT";
      setMeta("name", "robots", "noindex, follow");
      return;
    }

    const base = "https://honestvolt.in";
    const slug = product.slug || product.id;
    const url = `${base}/products/${encodeURIComponent(slug)}`;

    const title = `${product.name} | HONESTVOLT`;

    const description = (
      product.shortDescription ||
      product.description ||
      product.name
    ).replace(/\s+/g, " ").trim().slice(0, 160);

    const image = product.image
      ? new URL(product.image, base).href
      : `${base}/images/honestvolt-logo.png`;

    document.title = title;

    setMeta("name", "description", description);
    setMeta("name", "robots", "index, follow, max-image-preview:large");

    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:image", image);
    setMeta("property", "og:url", url);
    setMeta("property", "og:type", "product");

    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", image);

    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = url;

    const schema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Product",
          "@id": `${url}#product`,
          "name": product.name,
          "description": product.description || description,
          "image": image,
          "url": url,
          "category": product.categoryName,
          "additionalProperty": (product.specifications || [])
            .map(spec => ({
              "@type": "PropertyValue",
              "name": spec.label,
              "value": spec.value
            }))
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": base + "/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Products",
              "item": base + "/products"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": product.name,
              "item": url
            }
          ]
        }
      ]
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "honestvolt-product-schema";
    script.textContent = JSON.stringify(schema);

    document.getElementById(script.id)?.remove();
    document.head.appendChild(script);

    return () => {
      script.remove();

      setMeta("property", "og:type", "website");
      setMeta("property", "og:image",
        base + "/images/honestvolt-logo.png");

      setMeta("name", "twitter:card", "summary");
      setMeta("name", "twitter:image",
        base + "/images/honestvolt-logo.png");
    };
  }, [product, loading, error]);
}
