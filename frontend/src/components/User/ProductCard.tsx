import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { useCart } from '../../context/CartContext'; // 1. Import useCart

// Define the shape of a product
export interface Product {
  id: string | number;
  name: string;
  price: number;
  imageUrl: string; // URL to the product image
  rating?: number; // Optional rating
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  // 2. Get the addToCart function from the context
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    // 3. Call addToCart, passing the product and quantity
    addToCart(product, 1);
    // You can add a success alert here
    // alert(`${product.name} added to cart!`);
  };

  return (
    <div className="product-card flex h-full flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm
                   transition-shadow duration-300 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">
      
      <Link to={`/product/${product.id}`} className="no-underline">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="h-48 w-full object-cover" // 200px is h-50, 192px is h-48. h-48 is standard.
        />
        <div className="p-4">
          <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
            {product.name}
          </h3>
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-green-600 dark:text-green-400">
              ${product.price.toFixed(2)}
            </span>
            {product.rating && (
              <span className="flex items-center gap-1 text-gray-700 dark:text-gray-300">
                <Icon icon="mdi:star" className="text-amber-500" />
                {product.rating.toFixed(1)}
              </span>
            )}
          </div>
        </div>
      </Link>
      
      {/* 4. Attach the handleAddToCart function to the button */}
      {/* This button is pushed to the bottom of the card using mt-auto */}
      <button 
        onClick={handleAddToCart}
        className="mt-auto w-full cursor-pointer border-none bg-green-100 p-3
                   text-sm font-semibold text-green-800 transition-colors
                   hover:bg-green-200 dark:bg-green-800 dark:text-green-100
                   dark:hover:bg-green-700"
      >
        Add to Cart
      </button>
    </div>
  );
}