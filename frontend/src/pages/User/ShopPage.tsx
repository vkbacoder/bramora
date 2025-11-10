import ProductCard, { Product } from '../../components/User/ProductCard';
import SearchBar from '../../components/User/SearchBar';

// Dummy data for now
const dummyProducts: Product[] = [
  { id: 1, name: 'Seasoned Carrot', price: 10.00, imageUrl: '/images/products/1.png', rating: 5 },
  { id: 2, name: 'Lemon/Lime Slices', price: 8.00, imageUrl: '/images/products/2.png', rating: 4 },
  { id: 3, name: 'Seasoned Mint', price: 12.00, imageUrl: '/images/products/3.png', rating: 5 },
  { id: 4, name: 'Broccoli', price: 9.00, imageUrl: '/images/products/4.png', rating: 5 },
  { id: 5, name: 'Organic Oranges', price: 11.00, imageUrl: '/images/products/5.png', rating: 4 },
  { id: 6, name: 'Avocado', price: 10.00, imageUrl: '/images/products/6.png', rating: 5 },
  { id: 7, name: 'Fresh Lemon', price: 7.00, imageUrl: '/images/products/7.png', rating: 3 },
  { id: 8, name: 'Red Tomatoes', price: 13.00, imageUrl: '/images/products/8.png', rating: 5 },
];

export default function ProductListPage() {
  return (
    <div className="product-list-page">
      {/* 1. Page Header & Search */}
      <div className="bg-gray-50 px-5 py-10 text-center dark:bg-gray-800">
        <h1 className="mb-5 text-4xl font-bold text-gray-900 dark:text-white">Shop</h1>
        <SearchBar />
      </div>

      <div className="container mx-auto flex gap-8 px-5 py-10">
        {/* 2. Filter Sidebar (Hidden on mobile) */}
        <aside className="hidden w-72 flex-shrink-0 md:block">
          <h3 className="border-b border-gray-200 pb-3 text-xl font-semibold text-gray-900 dark:border-gray-700 dark:text-white">
            Categories
          </h3>
          <ul className="list-none space-y-2 py-4">
            <li>
              <a href="#" className="block py-1 text-gray-600 hover:text-green-600 dark:text-gray-300 dark:hover:text-green-400">
                Vegetables
              </a>
            </li>
            <li>
              <a href="#" className="block py-1 text-gray-600 hover:text-green-600 dark:text-gray-300 dark:hover:text-green-400">
                Fruits
              </a>
            </li>
            <li>
              <a href="#" className="block py-1 text-gray-600 hover:text-green-600 dark:text-gray-300 dark:hover:text-green-400">
                Meat
              </a>
            </li>
            <li>
              <a href="#" className="block py-1 text-gray-600 hover:text-green-600 dark:text-gray-300 dark:hover:text-green-400">
                Nuts
              </a>
            </li>
          </ul>

          <h3 className="mt-5 border-b border-gray-200 pb-3 text-xl font-semibold text-gray-900 dark:border-gray-700 dark:text-white">
            Filter by Price
          </h3>
          <div className="py-4">
            <input type="range" min="0" max="100" className="w-full" />
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Price: $0 - $100</p>
          </div>
        </aside>

        {/* 3. Product Grid */}
        <main className="flex-grow">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {dummyProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}