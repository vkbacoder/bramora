import { Link, useNavigate } from 'react-router-dom';
import CartItem from '../../components/User/CartItem';
import { useCart } from '../../context/CartContext';

export default function CartPage() {
  const { cartItems, totalPrice, cartCount } = useCart();
  const navigate = useNavigate();

  const tax = totalPrice * 0.05; // 5% tax
  const shipping = totalPrice > 0 ? 5.00 : 0; 
  const total = totalPrice + tax + shipping;

  const handleCheckout = () => {
    navigate('/checkout');
  };

  return (
    <div className="cart-page mx-auto max-w-6xl px-5 py-10">
      <h1 className="mb-8 text-3xl font-bold text-gray-900 dark:text-white">
        Your Cart ({cartCount} {cartCount === 1 ? 'item' : 'items'})
      </h1>
      
      {cartItems.length === 0 ? (
        <div className="rounded-lg bg-gray-50 px-5 py-16 text-center dark:bg-gray-800">
          <h2 className="text-2xl text-gray-600 dark:text-gray-400">Your cart is empty.</h2>
          <Link 
            to="/shop" 
            className="mt-5 inline-block rounded-lg bg-green-600 px-6 py-3 font-semibold text-white no-underline transition-colors hover:bg-green-700"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-10 md:flex-row">
          {/* Cart Items List */}
          <div className="flex-grow">
            {cartItems.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          {/* Order Summary */}
          <aside className="w-full flex-shrink-0 self-start rounded-lg border border-gray-200 bg-gray-50 p-6 dark:border-gray-700 dark:bg-gray-800 md:w-[350px]">
            <h2 className="border-b border-gray-300 pb-3 text-xl font-semibold text-gray-900 dark:border-gray-600 dark:text-white">
              Order Summary
            </h2>
            <div className="mt-5 flex justify-between text-base text-gray-700 dark:text-gray-300">
              <span>Subtotal</span>
              <span className="font-medium text-gray-900 dark:text-white">${totalPrice.toFixed(2)}</span>
            </div>
            <div className="mt-3 flex justify-between text-base text-gray-700 dark:text-gray-300">
              <span>Shipping</span>
              <span className="font-medium text-gray-900 dark:text-white">${shipping.toFixed(2)}</span>
            </div>
            <div className="mt-3 flex justify-between text-base text-gray-700 dark:text-gray-300">
              <span>Tax (5%)</span>
              <span className="font-medium text-gray-900 dark:text-white">${tax.toFixed(2)}</span>
            </div>
            <div className="mt-5 flex justify-between border-t border-gray-300 pt-5 text-lg font-bold text-gray-900 dark:border-gray-600 dark:text-white">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button 
              onClick={handleCheckout}
              className="mt-5 w-full cursor-pointer rounded-lg bg-green-600 py-4 px-4 text-lg font-semibold text-white transition-colors hover:bg-green-700"
            >
              Proceed to Checkout
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}