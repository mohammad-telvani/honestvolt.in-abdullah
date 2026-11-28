import { useState, useEffect } from "react";
import { fetchProducts } from "../data/catalogueService.js";

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    let requestId = 0;

    async function loadProducts() {
      const current = ++requestId;

      try {
        const data = await fetchProducts();

        if (active && current === requestId) {
          setProducts(data);
          setError(null);
        }
      } catch (err) {
        if (active && current === requestId) {
          setError(err.message);
        }
      } finally {
        if (active && current === requestId) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    window.addEventListener("focus", loadProducts);

    return () => {
      active = false;
      window.removeEventListener("focus", loadProducts);
    };
  }, []);

  return { products, loading, error };
}
