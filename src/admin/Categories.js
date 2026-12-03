import React, { useState } from "react";
import { supabase } from "../supabaseClient.js";
import useCategories from "../hooks/useCategories.js";

const emptyForm = {
  name: "",
  slug: "",
  short_description: "",
  image_url: "",
  icon: "Package",
  key_products: [],
  sort_order: 0,
  is_active: true
};

export default function Categories({ onView }) {
  const { categories, loading, error, refresh } =
    useCategories(true);

  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const change = (key, value) => {
    setForm(old => ({ ...old, [key]: value }));
  };

  const slugify = value => value.toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  function reset() {
    setForm({ ...emptyForm });
    setEditing(null);
    setFile(null);
  }

  function edit(category) {
    setEditing(category.id);

    setForm({
      name: category.name,
      slug: category.slug,
      short_description: category.short_description || "",
      image_url: category.image_url || "",
      icon: category.icon || "Package",
      key_products: category.key_products || [],
      sort_order: category.sort_order || 0,
      is_active: category.is_active
    });

    setFile(null);
    window.scrollTo(0, 0);
  }

  async function save(e) {
    e.preventDefault();
    setBusy(true);
    setMessage("");

    try {
      let image = form.image_url;

      if (file) {
        if (!["image/jpeg", "image/png", "image/webp"]
          .includes(file.type)) {
          throw new Error("Select JPG, PNG or WEBP.");
        }

        if (file.size > 5 * 1024 * 1024) {
          throw new Error("Maximum image size is 5 MB.");
        }

        const path = "categories/" +
          crypto.randomUUID() + "." +
          file.name.split(".").pop();

        const result = await supabase.storage
          .from("product-images")
          .upload(path, file);

        if (result.error) throw result.error;

        image = supabase.storage
          .from("product-images")
          .getPublicUrl(path).data.publicUrl;
      }

      const slug = editing
        ? form.slug
        : slugify(form.slug || form.name);

      if (!slug || !form.name.trim()) {
        throw new Error("Enter a valid category name.");
      }

      const payload = {
        ...form,
        name: form.name.trim(),
        slug,
        image_url: image,
        sort_order: Number(form.sort_order) || 0
      };

      const query = editing
        ? supabase.from("categories")
            .update(payload).eq("id", editing)
        : supabase.from("categories").insert(payload);

      const result = await query.select("id").single();

      if (result.error) throw result.error;

      reset();
      setMessage("Category saved successfully.");
      window.dispatchEvent(new Event("categories-updated"));

    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function remove(category) {
    if (category.productCount > 0) {
      setMessage("Move the products to another category first.");
      return;
    }

    if (!window.confirm("Delete " + category.name + "?")) {
      return;
    }

    setBusy(true);

    try {
      const { error } = await supabase
        .from("categories")
        .delete()
        .eq("id", category.id)
        .select("id")
        .single();

      if (error) throw error;

      setMessage("Category deleted.");
      window.dispatchEvent(new Event("categories-updated"));
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="admin-content-card">
      <h2>Category Management</h2>

      {(message || error) && (
        <p className="admin-error">{message || error}</p>
      )}

      <form className="hv-admin-form" onSubmit={save}>
        <h3>{editing ? "Edit Category" : "Add New Category"}</h3>

        <div className="hv-admin-grid">
          <label className="hv-admin-field">
            Category Name
            <input required value={form.name}
              onChange={e => change("name", e.target.value)} />
          </label>

          <label className="hv-admin-field">
            URL Slug
            <input disabled={Boolean(editing)}
              value={form.slug}
              placeholder="Automatically generated"
              onChange={e => change("slug", e.target.value)} />
          </label>

          <label className="hv-admin-field">
            Display Order
            <input type="number" value={form.sort_order}
              onChange={e => change("sort_order", e.target.value)} />
          </label>

          <label className="hv-admin-field">
            Category Icon
            <select value={form.icon}
              onChange={e => change("icon", e.target.value)}>
              {["Package", "ShieldAlert", "Cpu", "Zap", "Gauge"]
                .map(icon => (
                  <option key={icon}>{icon}</option>
                ))}
            </select>
          </label>
        </div>

        <label className="hv-admin-field">
          Description
          <textarea rows={4} value={form.short_description}
            onChange={e => change(
              "short_description", e.target.value
            )} />
        </label>

        <label className="hv-admin-field">
          Key Products (one per line)
          <textarea rows={4}
            value={form.key_products.join("\n")}
            onChange={e => change(
              "key_products", e.target.value.split("\n")
            )} />
        </label>

        <label className="hv-admin-field">
          Image URL
          <input value={form.image_url}
            onChange={e => change("image_url", e.target.value)} />
        </label>

        {form.image_url && (
          <img className="hv-admin-preview"
            src={form.image_url} alt="Category preview" />
        )}

        <label className="hv-admin-field">
          Upload Category Image
          <input type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={e => setFile(e.target.files[0] || null)} />
        </label>

        <label>
          <input type="checkbox"
            checked={form.is_active}
            onChange={e => change("is_active", e.target.checked)} />
          {" "}Publish Category
        </label>

        <div className="hv-admin-actions">
          <button className="hv-admin-primary" disabled={busy}>
            {busy ? "Saving..." : "Save Category"}
          </button>

          <button type="button"
            className="hv-admin-secondary"
            disabled={busy} onClick={reset}>
            Cancel
          </button>
        </div>
      </form>

      <hr />

      <div className="hv-admin-toolbar">
        <h2>Existing Categories ({categories.length})</h2>
        <button className="hv-admin-secondary" onClick={refresh}>
          Refresh
        </button>
      </div>

      {loading && <p>Loading categories...</p>}

      <div className="admin-stats">
        {categories.map(category => (
          <div className="admin-stat-card" key={category.id}>
            {category.image && (
              <img src={category.image} alt={category.name}
                style={{
                  width: "100%",
                  height: "150px",
                  objectFit: "contain"
                }} />
            )}

            <h3>{category.name}</h3>
            <h1>{category.productCount}</h1>
            <p>Total Products</p>

            <p className={category.is_active
              ? "hv-status-active" : "hv-status-inactive"}>
              {category.is_active ? "Published" : "Hidden"}
            </p>

            <div className="hv-admin-actions">
              <button className="hv-admin-primary"
                disabled={busy}
                onClick={() => edit(category)}>
                Edit
              </button>

              <button className="hv-admin-secondary"
                onClick={onView}>
                Products
              </button>

              <button className="hv-admin-danger"
                disabled={busy || category.productCount > 0}
                onClick={() => remove(category)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
