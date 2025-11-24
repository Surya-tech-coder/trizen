import React, { useEffect, useState } from 'react';
import './App.css';
import SearchBar from './SearchBar';

function App() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('/products');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setProducts(Array.isArray(data) ? data : []);
        setFiltered(Array.isArray(data) ? data : []);
      } catch (err) {
        setError('Failed to load products');
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    if (category === 'All') setFiltered(products);
    else setFiltered(products.filter(p => p.category === category));
  }, [category, products]);

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  // Simple currency conversion: source prices -> INR
  // Change `EXCHANGE_RATE` to update conversion (e.g., use live API for accurate rates)
  const EXCHANGE_RATE = 82; // 1 unit -> 82 INR (adjust as needed)
  const formatINR = (amount) => {
    const inr = (Number(amount) || 0) * EXCHANGE_RATE;
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(inr);
  };

  const handleSearch = async (term) => {
    const q = (term || '').trim();
    if (!q) {
      // empty search -> show all (respecting category)
      if (category === 'All') setFiltered(products);
      else setFiltered(products.filter(p => p.category === category));
      return;
    }

    try {
      setLoading(true);
      const url = new URL('/search', window.location.origin);
      url.searchParams.append('q', q);
      const response = await fetch(url.toString());
      if (!response.ok) throw new Error('Search request failed');
      const data = await response.json();
      setFiltered(Array.isArray(data) ? data : []);
      setCategory('All');
    } catch (err) {
      console.error('Search error', err);
      setFiltered([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-root">
      <header className="top-header">
        <div className="brand">Trizen-Ecom</div>
        <SearchBar onSearch={handleSearch} />
      </header>


      <main className="main-area">
        {loading && <div className="loading-message">Loading products...</div>}
        {error && <div className="error-message">{error}</div>}

        {!loading && !error && (
          <>
            <aside className="filters">
              <h3>Filters</h3>
              <label>
                Category
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
            </aside>

            <section className="products">
              {filtered.length === 0 ? (
                <div className="no-products">No products found</div>
              ) : (
                <div className="products-grid">
                  {filtered.map((p) => (
                    <article className="card" key={p.id || p._id}>
                      <div className="card-image">
                        <img src={p.image} alt={p.name} />
                      </div>
                      <div className="card-body">
                        <h4 className="card-title">{p.name}</h4>
                        <div className="card-meta">
                          <div className="price">{formatINR(p.price)}</div>
                          <div className="rating">{'★'.repeat(Math.round(p.rating || 0))}</div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
