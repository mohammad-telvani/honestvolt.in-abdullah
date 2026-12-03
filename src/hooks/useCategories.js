import { useState, useEffect, useCallback } from "react";
import { fetchCategories } from "../data/categoryService.js";

export default function useCategories(admin = false) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      setCategories(await fetchCategories(admin));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [admin]);

  useEffect(() => {
    refresh();

    window.addEventListener("focus", refresh);
    window.addEventListener("categories-updated", refresh);

    return () => {
      window.removeEventListener("focus", refresh);
      window.removeEventListener("categories-updated", refresh);
    };
  }, [refresh]);

  return { categories, loading, error, refresh };
}
