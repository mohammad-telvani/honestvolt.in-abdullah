const { createClient } = require("@supabase/supabase-js");

exports.handler = async () => {
  try {
    const base = "https://honestvolt.in";

    const supabaseUrl = process.env.SITEMAP_SUPABASE_URL;
    const supabaseKey = process.env.SITEMAP_SUPABASE_KEY;

    if (!supabaseUrl || !supabaseKey) {
      throw new Error("Missing Supabase environment variables");
    }

    const supabase = createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false
      }
    });

    const urls = new Set([
      `${base}/`,
      `${base}/products`,
      `${base}/about`,
      `${base}/certifications`,
      `${base}/contact`
    ]);

    const pageSize = 500;
    let offset = 0;

    while (true) {
      const { data, error } = await supabase
        .from("products")
        .select("slug")
        .eq("is_active", true)
        .order("id", { ascending: true })
        .range(offset, offset + pageSize - 1);

      if (error) throw error;

      for (const product of data || []) {
        if (product.slug) {
          urls.add(
            `${base}/products/${encodeURIComponent(product.slug)}`
          );
        }
      }

      if (!data || data.length < pageSize) break;

      offset += pageSize;
    }

    const escapeXML = value => String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");

    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...Array.from(urls).map(url =>
        `  <url><loc>${escapeXML(url)}</loc></url>`
      ),
      '</urlset>'
    ].join("\n");

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=300"
      },
      body: xml
    };

  } catch (error) {
    console.error("Sitemap error:", error.message);

    return {
      statusCode: 503,
      headers: {
        "Content-Type": "text/plain",
        "Cache-Control": "no-store"
      },
      body: "Sitemap temporarily unavailable."
    };
  }
};
