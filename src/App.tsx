import { useState, useEffect, useCallback } from 'react';
import type { Product, ViewMode } from './types/product';
import { fetchProducts } from './services/api';
import './App.css';

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [debounce,setDebounce] = useState("")
  const [view, setView] = useState<ViewMode>((import.meta.env.VITE_DEFAULT_VIEW as ViewMode) || 'admin');
  const [showNewOnly, setShowNewOnly] = useState(false);
 

  //delay seach input
  useEffect(()=>{
    const delay = setTimeout(() => setDebounce(search),300);
    return () => clearTimeout(delay);
  },[search])

  // Fetch products
  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params: { q?: string; view?: string } = {};

      if (debounce) params.q =debounce;
      
      if (view !== 'admin') params.view = view;
      
      const data = await fetchProducts(params);
      setProducts(data);
    } catch (err) {
    console.log(err)
      setError('Failed to fetch products. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, [debounce, view]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  // filters  
  const filteredProducts = showNewOnly ? products.filter(p => p.isNew) : products;
 const sortProducts = [...filteredProducts].sort((a, b) => b.name.localeCompare(a.name));
  return (
    <div className="app">
      <h1>Products</h1>

      <div className="controls">
        <div>
          <label htmlFor="search">Search by name:</label>
          <input
            id="search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Enter product name"
          />
        </div>

        <div>
          <label htmlFor="view">View:</label>
          <select id="view" value={view} onChange={(e) => setView(e.target.value as ViewMode)}>
            <option value="admin">Admin</option>
            <option value="doctor">Doctor</option>
          </select>
        </div>

        <div>
          <label>
            <input
              type="checkbox"
              checked={showNewOnly}
              onChange={(e) => setShowNewOnly(e.target.checked)}
            />
            Show only new products
          </label>
        </div>
      </div>

      {loading && <p>Loading prod...</p>}
      {error && <p className="error">Error: {error}</p>}
      {!loading && !error && sortProducts.length === 0 && <p>No products found.</p>}

      {!loading && !error && (
        <ul className="product-list">
          {sortProducts.map((product) => (
            <li key={product.id} className="product-item">
              <h2>{product.name}</h2>
              <p>Category: {product.category}</p>
              <p>Brand: {product.brand}</p>
            
              
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
