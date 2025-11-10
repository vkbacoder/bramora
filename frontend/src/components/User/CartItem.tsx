import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { Product } from './ProductCard';
import { useCart } from '../../context/CartContext'; // 1. Import useCart

// Update props to include cart functions
interface CartItemProps {
  item: Product & { quantity: number };
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart(); // 2. Get cart functions
  const subtotal = item.price * item.quantity;

  // 3. Create handlers for cart actions
  const handleIncrease = () => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const handleDecrease = () => {
    updateQuantity(item.id, item.quantity - 1); // The context handles < 1
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  return (
    <div className="flex items-center gap-4 border-b border-gray-200 py-4 dark:border-gray-700">
      {/* Product Image & Name */}
      <img 
        src={item.imageUrl || '/images/products/1.png'} 
        alt={item.name} 
        className="h-20 w-20 rounded-lg object-cover"
      />
      <div className="flex-grow">
        <Link to={`/product/${item.id}`} className="no-underline">
          <h3 className="text-lg font-semibold text-gray-800 hover:text-green-600 dark:text-white dark:hover:text-green-400">
            {item.name}
          </h3>
        </Link>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          Price: ${item.price.toFixed(2)}
        </span>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center gap-2 rounded-lg border border-gray-300 dark:border-gray-600">
        <button 
          onClick={handleDecrease}
          className="cursor-pointer p-2 text-lg text-gray-700 dark:text-gray-200"
        >
          -
        </button>
        <span className="min-w-[30px] text-center font-semibold text-gray-900 dark:text-white">
          {item.quantity}
        </span>
        <button 
          onClick={handleIncrease}
          className="cursor-pointer p-2 text-lg text-gray-700 dark:text-gray-200"
        >
          +
        </button>
      </div>

      {/* Subtotal */}
      <div className="w-24 text-right text-lg font-bold text-gray-900 dark:text-white">
        ${subtotal.toFixed(2)}
      </div>

      {/* Remove Button */}
      <button 
        onClick={handleRemove}
        className="cursor-pointer p-2 text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-500"
      >
        <Icon icon="mdi:delete" fontSize={24} />
      </button>
    </div>
  );
}