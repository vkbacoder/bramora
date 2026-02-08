import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import { getProducts } from '../../api/products';
import { Product } from '../../types/product';
import Loader from '../../components/Common/Loader';

export default function ProductGrid() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await getProducts();
        // Take only the first 8 products for the home page
        setProducts(response.data.slice(0, 8));
      } catch (err) {
        console.error("Failed to fetch products for home page", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <div className="py-20 flex justify-center"><Loader /></div>;
  }

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        
        {/* Header and Filters */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Our Popular Products</h2>
          <div className="mt-6 flex justify-center gap-6 flex-wrap">
            <button className="border-b-2 border-green-600 font-medium text-green-600 dark:border-green-400 dark:text-green-400">
              All
            </button>
            <button className="font-medium text-gray-500 hover:text-green-600 dark:text-gray-400 dark:hover:text-green-400">
              Vegetables
            </button>
            <button className="font-medium text-gray-500 hover:text-green-600 dark:text-gray-400 dark:hover:text-green-400">
              Fruits
            </button>
            <button className="font-medium text-gray-500 hover:text-green-600 dark:text-gray-400 dark:hover:text-green-400">
              Nuts
            </button>
            <button className="font-medium text-gray-500 hover:text-green-600 dark:text-gray-400 dark:hover:text-green-400">
              Meat
            </button>
          </div>
        </div>

        {/* Product Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-500">
            No products found. Start adding some!
          </div>
        )}

      </div>
    </section>
  );
}