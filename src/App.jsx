import { useState, useEffect } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';


function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // {loading && <p>Loading...</p>}
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(response => response.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Catalogue</h1>
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ padding: "8px", width: "100%", marginBottom: "20px" }}
      />
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>Error loading products.</p>}
      {!loading && !error && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
          {filtered.length > 0 ? (
            filtered.map(p => (
              <div
                key={p.id}
                style={{
                  border: "1px solid #ccc",
                  padding: "10px",
                  width: "180px",
                  textAlign: "center",
                }}
              >
                <img
                  src={p.image}
                  alt={p.title}
                  style={{
                    width: "100px",
                    height: "100px",
                    objectFit: "contain",
                  }}
                />
                <h4 style={{ fontSize: "14px" }}>{p.title}</h4>
                <p>${p.price}</p>
              </div>
            ))
          ) : (
            <p>No products found.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default App;