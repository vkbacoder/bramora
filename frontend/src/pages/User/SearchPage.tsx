import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard, { Product } from '../../components/User/ProductCard';
import SearchBar from '../../components/User/SearchBar';

// --- Dummy Data ---
// (This remains the same)
const dummyProducts: Product[] = [
  { id: 1, name: 'Seasoned Carrot', price: 10.00, imageUrl: '/images/products/1.png', rating: 5 },
  { id: 6, name: 'Organic Carrots', price: 10.00, imageUrl: '/images/products/6.png', rating: 5 },
];
// --- End Dummy Data ---

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');

  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // (useEffect logic remains the same)
  useEffect(() => {
    setLoading(true);
    console.log(`Searching for: ${query}`);
    setTimeout(() => {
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
      <div className="bg-gray-50 px-5 py-10 text-center dark:bg-gray-800">
        <h1 className="mb-5 text-3xl font-bold text-gray-900 dark:text-white">
          Search Results for "{query}"
        </h1>
        {/* We reuse the SearchBar component so the user can search again */}
        <SearchBar />
      </div>

      {/* 2. Results Grid */}
      <div className="mx-auto my-10 max-w-6xl px-5">
        {loading ? (
          <div className="text-center text-lg text-gray-700 dark:text-gray-300">Searching...</div>
        ) : (
          <>
            {results.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {results.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="rounded-lg bg-gray-50 p-10 text-center dark:bg-gray-800">
                <h2 className="text-2xl text-gray-600 dark:text-gray-400">
                  No products found for "{query}".
                </h2>
                <p className="mt-3 text-gray-500">
                  Try searching for a different keyword.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}