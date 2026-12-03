import { supabase } from "../supabaseClient.js";

export async function fetchCategories(admin = false) {
  let query = supabase
    .from("categories")
    .select("*")
    .order("sort_order")
    .order("name");

  if (!admin) {
    query = query.eq("is_active", true);
  }

  const { data, error } = await query;

  if (error) throw error;

  let productQuery = supabase
    .from("products")
    .select("category");

  if (!admin) {
    productQuery = productQuery.eq("is_active", true);
  }

  const result = await productQuery;

  if (result.error) throw result.error;

  return (data || []).map(c => ({
    ...c,
    shortDescription: c.short_description || "",
    image: c.image_url || "",
    keyProducts: c.key_products || [],
    productCount: (result.data || []).filter(
      p => p.category === c.slug
    ).length
  }));
}
