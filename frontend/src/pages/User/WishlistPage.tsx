import { Link } from 'react-router-dom';
import ProductCard, { Product } from '../../components/User/ProductCard';

// Dummy data for now. This will come from a WishlistContext later.
const dummyWishlistItems: Product[] = [
  { id: 3, name: 'Seasoned Mint', price: 12.00, imageUrl: '/images/products/3.png', rating: 5 },
  { id: 7, name: 'Fresh Lemon', price: 7.00, imageUrl: '/images/products/7.png', rating: 3 },
];

export default function WishlistPage() {
  return (
    <div className="wishlist-page mx-auto max-w-6xl px-5 py-10">
      <h1 className="mb-8 text-3xl font-bold text-gray-900 dark:text-white">
        Your Wishlist
      </h1>
      
      {dummyWishlistItems.length === 0 ? (
        <div className="rounded-lg bg-gray-50 px-5 py-16 text-center dark:bg-gray-800">
          <h2 className="text-2xl text-gray-600 dark:text-gray-400">
            Your wishlist is empty.
          </h2>
          <p className="mt-3 text-gray-500">
            Products you save for later will appear here.
          </p>
          <Link 
            to="/shop" 
            className="mt-5 inline-block rounded-lg bg-green-600 px-6 py-3 font-semibold text-white no-underline transition-colors hover:bg-green-700"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {dummyWishlistItems.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}