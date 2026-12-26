import { useState, useEffect } from "react";
import ProductTable from "./ProductTable";

function ProductsFromAPI() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";
const response = await fetch(`${API_URL}/api/products`);
        if (!response.ok) {
          throw new Error("Unable to fetch products");
        }
        const data = await response.json();
        setProducts(data);
        setError("");
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [refreshCount]);

  function handleRefresh() {
    setLoading(true);
    setRefreshCount(count => count + 1);
  }

  return (
    <div>
      <h1>Products from Backend API</h1>
      <button onClick={handleRefresh} disabled={loading}>Refresh Data</button>
      {loading && <p>Loading products...</p>}
      {error && <p>Error: {error}</p>}
      <ProductTable data={products} />
    </div>
  );
}

export default ProductsFromAPI;