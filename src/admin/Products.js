import React, { useState } from "react";
import { supabase } from "../supabaseClient.js";
import useCategories from "../hooks/useCategories.js";

export default function Products({
  products = [],
  onEdit,
  onAdd,
  onRefresh
}) {
  const { categories } = useCategories(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const filtered = products.filter(p =>
    (category === "all" || p.category === category) &&
    (status === "all" ||
      (status === "active" && p.is_active) ||
      (status === "inactive" && !p.is_active)) &&
    `${p.name} ${p.brand || ""} ${p.model || ""}`
      .toLowerCase().includes(search.toLowerCase())
  );

  const toggle = async product => {
    setBusy(true);
    setError("");

    try {
      const { error } = await supabase
        .from("products")
        .update({ is_active: !product.is_active })
        .eq("id", product.id)
        .select("id")
        .single();

      if (error) throw error;

      await onRefresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const remove = async product => {
    if (!window.confirm(
      `Permanently delete ${product.name}?`
    )) return;

    setBusy(true);
    setError("");

    try {
      const { error } = await supabase
        .from("products")
        .delete()
        .eq("id", product.id)
        .select("id")
        .single();

      if (error) throw error;

      await onRefresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="admin-content-card">

      <div className="hv-admin-toolbar">
        <h2>Manage Products ({products.length})</h2>

        <button
          className="hv-admin-primary"
          onClick={onAdd}
        >
          + Add Product
        </button>
      </div>

      {error && (
        <div className="admin-error">{error}</div>
      )}

      <div className="hv-admin-toolbar">

        <input
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          <option value="all">All Categories</option>

          {categories.map(c => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          value={status}
          onChange={e => setStatus(e.target.value)}
        >
          <option value="all">All Statuses</option>
          <option value="active">Published</option>
          <option value="inactive">Hidden</option>
        </select>

        <button
          className="hv-admin-secondary"
          onClick={onRefresh}
        >
          Refresh
        </button>

      </div>

      <div className="hv-admin-table-wrap">
        <table className="hv-admin-table">

          <thead>
            <tr>
              <th>Image</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map(p => (
              <tr key={p.id}>

                <td>
                  {p.image_url && (
                    <img src={p.image_url} alt={p.name} />
                  )}
                </td>

                <td>
                  <strong>{p.name}</strong>
                  <br />
                  <small>{p.brand || ""}</small>
                </td>

                <td>
                  {p.category_name || p.category}
                </td>

                <td>
                  {p.in_stock ? "In Stock" : "Out of Stock"}
                </td>

                <td>
                  <span className={
                    p.is_active
                      ? "hv-status-active"
                      : "hv-status-inactive"
                  }>
                    {p.is_active ? "Published" : "Hidden"}
                  </span>
                </td>

                <td>
                  <div className="hv-admin-actions">

                    <button
                      className="hv-admin-primary"
                      disabled={busy}
                      onClick={() => onEdit(p)}
                    >
                      Edit
                    </button>

                    <button
                      className="hv-admin-secondary"
                      disabled={busy}
                      onClick={() => toggle(p)}
                    >
                      {p.is_active ? "Hide" : "Publish"}
                    </button>

                    <button
                      className="hv-admin-danger"
                      disabled={busy}
                      onClick={() => remove(p)}
                    >
                      Delete
                    </button>

                  </div>
                </td>

              </tr>
            ))}
          </tbody>

        </table>

        {!filtered.length && (
          <p>No products found.</p>
        )}

      </div>
    </div>
  );
}

