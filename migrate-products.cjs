const fs = require("fs");

async function migrate() {
  const source = fs.readFileSync(
    "./src/data/products.js", "utf8"
  );

  const moduleURL =
    "data:text/javascript;base64," +
    Buffer.from(source).toString("base64");

  const { default: products } = await import(moduleURL);

  const quote = (value) =>
    "'" + String(value ?? "").replace(/'/g, "''") + "'";

  const json = (value) =>
    quote(JSON.stringify(value)) + "::jsonb";

  const rows = products.map((p, index) => {
    return "(" + [
      quote(p.name),
      quote(p.slug),
      quote(p.category),
      quote(p.categoryName),
      quote(p.image),
      quote(p.shortDescription),
      quote(p.description),
      p.featured ? "true" : "false",
      json(p.features || []),
      json(p.specifications || []),
      quote(p.specificationsMessage),
      json(p.relatedProducts || []),
      "true",
      "true",
      index
    ].join(", ") + ")";
  });

  const sql = `
BEGIN;

INSERT INTO public.products (
  name,
  slug,
  category,
  category_name,
  image_url,
  short_description,
  description,
  featured,
  features,
  specifications,
  specifications_message,
  related_products,
  is_active,
  in_stock,
  sort_order
)
VALUES
${rows.join(",\n")}
ON CONFLICT (slug) DO NOTHING;

COMMIT;
`;

  fs.writeFileSync(
    "migrate-products.sql", sql, "utf8"
  );

  console.log(
    products.length + " products ready for migration."
  );
}

migrate().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
