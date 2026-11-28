import React from "react";
import categories from "../data/categories.js";

export default function Categories({
  products = [],
  onView
}) {
  return (
    <div className="admin-content-card">

      <h2>Product Categories</h2>
      <p>Manage your industrial product catalogue.</p>

      <div className="admin-stats">

        {categories.map(category => {

          const items = products.filter(
            p => p.category === category.slug
          );

          return (
            <div
              className="admin-stat-card"
              key={category.slug}
            >

              {category.image && (
                <img
                  src={category.image}
                  alt={category.name}
                  style={{
                    width: "100%",
                    height: "150px",
                    objectFit: "contain"
                  }}
                />
              )}

              <h3>{category.name}</h3>

              <h1>{items.length}</h1>

              <p>Total Products</p>

              <p>
                Published: {
                  items.filter(p => p.is_active).length
                }
              </p>

              <p>
                Hidden: {
                  items.filter(p => !p.is_active).length
                }
              </p>

              <button
                className="hv-admin-primary"
                onClick={onView}
              >
                Manage Products
              </button>

            </div>
          );
        })}

      </div>
    </div>
  );
}
