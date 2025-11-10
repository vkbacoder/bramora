import  { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard, { Product } from '../../components/User/ProductCard';
import SearchBar from '../../components/User/SearchBar';

// --- Dummy Data ---
// In a real app, you'd fetch this from your API using the search term
const dummyProducts: Product[] = [
  { id: 1, name: 'Seasoned Carrot', price: 10.00, imageUrl: '/images/products/1.png', rating: 5 },
  { id: 6, name: 'Organic Carrots', price: 10.00, imageUrl: '/images/products/6.png', rating: 5 },
];
// --- End Dummy Data ---

export default function SearchPage() {
  // 1. Get the search query from the URL
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');

  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // 2. Simulate fetching results based on the query
  useEffect(() => {
    setLoading(true);
    console.log(`Searching for: ${query}`);
    // --- Simulate API Fetch ---
    setTimeout(() => {
      // In a real app, your API would do the filtering.
      // Here, we just return the dummy "carrot" products if the query matches.
      if (query && query.toLowerCase().includes('carrot')) {
        setResults(dummyProducts);
      } else {
        setResults([]);
      }
      setLoading(false);
    }, 300);
  }, [query]);

  return (
    <div className="search-page-container">
      {/* 1. Page Header & Search Bar */}
      <div style={{ padding: '40px 20px', background: '#f9f9f9', textAlign: 'center' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 700, marginBottom: '20px' }}>
          Search Results for "{query}"
        </h1>
        {/* We reuse the SearchBar component so the user can search again */}
        <SearchBar />
      </div>

      {/* 2. Results Grid */}
      <div style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 20px' }}>
        {loading ? (
          <div style={{ textAlign: 'center', fontSize: '18px' }}>Searching...</div>
        ) : (
          <>
            {results.length > 0 ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '24px' }}>
                {results.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '40px', background: '#f9f9f9', borderRadius: '8px' }}>
                <h2 style={{ fontSize: '24px', color: '#555' }}>No products found for "{query}".</h2>
                <p style={{ marginTop: '10px' }}>Try searching for a different keyword.</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}