import React, { useState } from "react";
import { supabase } from "../supabaseClient.js";
import useCategories from "../hooks/useCategories.js";

export default function ProductForm({ product, onSaved, onCancel }) {
  const { categories, loading: categoriesLoading } = useCategories(true);
  const [form, setForm] = useState({
    name: "",
    slug: "",
    category: "",
    brand: "",
    model: "",
    price: "",
    image_url: "",
    short_description: "",
    description: "",
    specifications_message: "",
    featured: false,
    in_stock: true,
    is_active: true,
    sort_order: 0,
    ...product
  });

  const [features, setFeatures] = useState(
    (product?.features || []).join("\n")
  );

  const [specs, setSpecs] = useState(
    Array.isArray(product?.specifications)
      ? product.specifications
      : []
  );

  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const change = (key, value) => {
    setForm(old => ({ ...old, [key]: value }));
  };

  const slugify = value => value.toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  const save = async e => {
    e.preventDefault();
    setBusy(true);
    setError("");

    try {
      let image = form.image_url;

      if (file) {
        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
          throw new Error("Select a JPG, PNG or WEBP image.");
        }

        if (file.size > 5 * 1024 * 1024) {
          throw new Error("Maximum image size is 5 MB.");
        }

        const extension = file.name.split(".").pop();
        const filename = crypto.randomUUID() + "." + extension;

        const { error: uploadError } = await supabase.storage
          .from("product-images")
          .upload(filename, file);

        if (uploadError) throw uploadError;

        image = supabase.storage
          .from("product-images")
          .getPublicUrl(filename).data.publicUrl;
      }

      const slug = slugify(form.slug || form.name);

      if (!slug) throw new Error("Enter a valid product name or slug.");

      const payload = {
        name: form.name.trim(),
        slug,
        category: form.category,
        category_name: categories.find(
          c => c.slug === form.category
        )?.name || form.category,
        brand: form.brand || null,
        model: form.model || null,
        price: form.price === "" || form.price == null
          ? null : Number(form.price),
        image_url: image,
        short_description: form.short_description,
        description: form.description,
        specifications_message: form.specifications_message,
        features: features.split("\n").map(x => x.trim()).filter(Boolean),
        specifications: specs.filter(s => s.label.trim()),
        featured: form.featured,
        in_stock: form.in_stock,
        is_active: form.is_active,
        sort_order: Number(form.sort_order) || 0
      };

      const query = product?.id
        ? supabase.from("products").update(payload).eq("id", product.id)
        : supabase.from("products").insert(payload);

      const { error: saveError } = await query.select("id").single();

      if (saveError) throw saveError;

      onSaved();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const field = (key, label, type = "text") => (
    <label className="hv-admin-field">
      {label}
      <input
        type={type}
        value={form[key] ?? ""}
        required={key === "name"}
        onChange={e => change(key, e.target.value)}
      />
    </label>
  );

  return (
    <form className="admin-content-card hv-admin-form" onSubmit={save}>
      <h2>{product ? "Edit Product" : "Add New Product"}</h2>

      {error && <div className="admin-error">{error}</div>}

      <div className="hv-admin-grid">
        {field("name", "Product Name")}
        {field("slug", "Product URL Slug (optional)")}

        <label className="hv-admin-field">
          Category
          <select
            required value={form.category}
            onChange={e => change("category", e.target.value)}
          >
            <option value="">Select Category</option>
    {categories.map(c => (
              <option key={c.slug} value={c.slug}>{c.name}</option>
            ))}
          </select>
        </label>

        {field("brand", "Brand")}
        {field("model", "Model")}
        {field("price", "Price (optional)", "number")}
        {field("sort_order", "Display Order", "number")}
      </div>

      <label className="hv-admin-field">
        Short Description
        <textarea rows="3"
          value={form.short_description || ""}
          onChange={e => change("short_description", e.target.value)}
        />
      </label>

      <label className="hv-admin-field">
        Full Description
        <textarea rows="6"
          value={form.description || ""}
          onChange={e => change("description", e.target.value)}
        />
      </label>

      <label className="hv-admin-field">
        Key Features (one feature per line)
        <textarea rows="5"
          value={features}
          onChange={e => setFeatures(e.target.value)}
        />
      </label>

      <h3>Product Image</h3>

      {form.image_url && (
        <img className="hv-admin-preview"
          src={form.image_url} alt="Product preview" />
      )}

      {field("image_url", "Image URL")}

      <label className="hv-admin-field">
        Upload New Image
        <input type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={e => setFile(e.target.files[0] || null)}
        />
      </label>

      {file && <p>Selected: {file.name}</p>}

      <h3>Technical Specifications</h3>

      {specs.map((spec, index) => (
        <div className="hv-admin-spec" key={index}>
          <input placeholder="Specification name"
            value={spec.label}
            onChange={e => setSpecs(old => old.map(
              (s, i) => i === index
                ? { ...s, label: e.target.value } : s
            ))}
          />

          <input placeholder="Specification value"
            value={spec.value}
            onChange={e => setSpecs(old => old.map(
              (s, i) => i === index
                ? { ...s, value: e.target.value } : s
            ))}
          />

          <button type="button" className="hv-admin-danger"
            onClick={() => setSpecs(old => old.filter(
              (_, i) => i !== index
            ))}
          >Remove</button>
        </div>
      ))}

      <button type="button" className="hv-admin-secondary"
        onClick={() => setSpecs(old => [
          ...old, { label: "", value: "" }
        ])}
      >+ Add Specification</button>

      {field("specifications_message", "Specifications Notice")}

      <div className="hv-admin-checks">
        {[
          ["is_active", "Publish on Website"],
          ["in_stock", "In Stock"],
          ["featured", "Featured Product"]
        ].map(([key, label]) => (
          <label key={key}>
            <input type="checkbox"
              checked={Boolean(form[key])}
              onChange={e => change(key, e.target.checked)}
            /> {label}
          </label>
        ))}
      </div>

      <div className="hv-admin-actions">
        <button className="hv-admin-primary" disabled={busy || categoriesLoading}>
          {busy ? "Saving..." : "Save Product"}
        </button>

        <button type="button" className="hv-admin-secondary"
          disabled={busy || categoriesLoading} onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
