import { useEffect, useState } from "react";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

function App() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("Checking...");
  const [error, setError] = useState("");

  async function loadProducts() {
    try {
      const response = await fetch(`${API_URL}/api/products`);

      if (!response.ok) {
        throw new Error("Backend request failed");
      }

      const data = await response.json();

      setProducts(data);
      setStatus("Connected");
      setError("");
    } catch (err) {
      setStatus("Disconnected");
      setError(err.message);
    }
  }

  useEffect(() => {
  let cancelled = false;

  async function fetchInitialProducts() {
    try {
      const response = await fetch(`${API_URL}/api/products`);

      if (!response.ok) {
        throw new Error("Backend request failed");
      }

      const data = await response.json();

      if (!cancelled) {
        setProducts(data);
        setStatus("Connected");
        setError("");
      }
    } catch (err) {
      if (!cancelled) {
        setStatus("Disconnected");
        setError(err.message);
      }
    }
  }

  fetchInitialProducts();

  return () => {
    cancelled = true;
  };
}, []);

  return (
    <main className="container">
      <header>
        <h1>CloudCart</h1>
        <p>Cloud-Native E-Commerce Platform</p>
      </header>

      <section className="status">
        Backend Status: <strong>{status}</strong>
      </section>

      {error && <p className="error">{error}</p>}

      <section>
        <div className="section-header">
          <h2>Available Products</h2>
          <button onClick={loadProducts}>Refresh</button>
        </div>

        <div className="products">
          {products.map((product) => (
            <article className="product" key={product.id}>
              <h3>{product.name}</h3>
              <p>Price: ₹{product.price}</p>
              <p>Stock: {product.quantity}</p>
            </article>
          ))}
        </div>

        {status === "Connected" && products.length === 0 && (
          <p>No products available.</p>
        )}
      </section>
    </main>
  );
}

export default App;
