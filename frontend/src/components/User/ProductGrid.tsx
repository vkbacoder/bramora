import ProductCard, { Product } from './ProductCard'; // 1. Import ProductCard

// 2. Updated dummy data to match the Product interface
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

export default function ProductGrid() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        
        {/* Header and Filters */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Our Popular Products</h2>
          <div className="mt-6 flex justify-center gap-6">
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

        {/* 3. Product Grid - now uses ProductCard */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {dummyProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </section>
  );
}