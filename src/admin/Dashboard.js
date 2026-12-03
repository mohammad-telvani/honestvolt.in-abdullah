import PaymentNotice from "./PaymentNotice.js";
import EmailMarketing from "./EmailMarketing.js";
import Advertisements from "./Advertisements.js";
import React, { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";
import Login from "./Login";
import Products from "./Products.js";
import AddProduct from "./AddProduct.js";
import EditProduct from "./EditProduct.js";
import Categories from "./Categories.js";
import "./Admin.css";

const ADMIN_UID = "7c6239d5-0735-47a4-b19f-2c5480ec9641";

export default function Dashboard() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState("Dashboard");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refreshProducts = () => {
    setRefreshKey(old => old + 1);
  };

  const afterSave = () => {
    refreshProducts();
    setPage("Products");
  };
  const [error, setError] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data, error }) => {
      if (error) setError(error.message);
      setSession(data?.session || null);
      setLoading(false);
    });

    const { data: { subscription } } =
      supabase.auth.onAuthStateChange((event, session) => {
        setSession(session);
      });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session?.user?.id !== ADMIN_UID) {
      setProducts([]);
      return;
    }

    async function loadProducts() {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        setError(error.message);
      } else {
        setProducts(data || []);
        setError("");
      }
    }

    loadProducts();
  }, [session, refreshKey]);

  const logout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) setError(error.message);
  };

  if (loading) return <p>Loading admin portal...</p>;

  if (!session) {
    return <Login onLogin={setSession} />;
  }

  if (session.user.id !== ADMIN_UID) {
    return (
      <div className="admin-login-page">
        <div className="admin-login-card">
          <h1>Access denied</h1>
          <button onClick={logout}>Sign out</button>
          {error && <p>{error}</p>}
        </div>
      </div>
    );
  }

  const categories = new Set(
    products.map(p => p.category).filter(Boolean)
  );

  return (
    <div className="admin-layout">

      <aside className="admin-sidebar">
        <h2>ADMIN PORTAL</h2>
        <p>Catalogue Management</p>

        {["Dashboard", "Products", "Add Product",
          "Categories", "Advertisements", "Email Marketing"].map(item => (
          <button
            key={item}
            className={page === item ? "active" : ""}
            onClick={() => setPage(item)}
          >
            {item}
          </button>
        ))}

        <button className="admin-logout" onClick={logout}>
          Logout
        </button>
      </aside>

      <main className="admin-main">

        <header className="admin-topbar">
          <h2>{page}</h2>
          <span>{session.user.email}</span>
        </header>

        {error && <div className="admin-error">{error}</div>}

        {page === "Dashboard" && (
          <>
            <div className="admin-stats">

              <div className="admin-stat-card">
                <p>Total Products</p>
                <h1>{products.length}</h1>
              </div>

              <div className="admin-stat-card">
                <p>Published Products</p>
                <h1>
                  {products.filter(p => p.is_active).length}
                </h1>
              </div>

              <div className="admin-stat-card">
                <p>Categories</p>
                <h1>{categories.size}</h1>
              </div>

              <div className="admin-stat-card">
                <p>Out of Stock</p>
                <h1>
                  {products.filter(p => !p.in_stock).length}
                </h1>
              </div>

            </div>

            <div className="admin-content-card">
              <h2>Welcome to Catalogue Management</h2>
              <p>
                Manage your website products from this portal.
              </p>
            </div>
          </>
        )}

        {page === "Products" && (
  <Products
    products={products}
    onRefresh={refreshProducts}
    onAdd={() => setPage("Add Product")}
    onEdit={product => {
      setSelectedProduct(product);
      setPage("Edit Product");
    }}
  />
)}

{page === "Add Product" && (
  <AddProduct
    onSaved={afterSave}
    onCancel={() => setPage("Products")}
  />
)}

{page === "Edit Product" && selectedProduct && (
  <EditProduct
    key={selectedProduct.id}
    product={selectedProduct}
    onSaved={afterSave}
    onCancel={() => setPage("Products")}
  />
)}

{page === "Categories" && (
  <Categories
    products={products}
    onView={() => setPage("Products")}
  />
)}
{page === "Advertisements" && <Advertisements />}
{page === "Email Marketing" && <EmailMarketing />}
<PaymentNotice />
        </main>
    </div>
  );
}
