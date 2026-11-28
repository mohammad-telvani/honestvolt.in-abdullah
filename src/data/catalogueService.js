import { supabase } from "../supabaseClient.js";

export function formatProduct(row) {
  return {
    id: row.slug,
    databaseId: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category,
    categoryName: row.category_name || row.category,
    image: row.image_url || "",
    featured: Boolean(row.featured),
    shortDescription: row.short_description || "",
    description: row.description || "",
    features: Array.isArray(row.features)
      ? row.features : [],
    specifications: Array.isArray(row.specifications)
      ? row.specifications : [],
    specificationsMessage:
      row.specifications_message || "",
    relatedProducts: Array.isArray(row.related_products)
      ? row.related_products : [],
    inStock: row.in_stock,
    isActive: row.is_active,
    brand: row.brand,
    model: row.model,
    price: row.price
  };
}

export async function fetchProducts() {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .order("id", { ascending: true });

  if (error) throw error;

  return (data || []).map(formatProduct);
}
