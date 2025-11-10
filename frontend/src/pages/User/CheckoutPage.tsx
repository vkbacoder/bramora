import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext'; // 1. Import useCart

// Simple Input component using Tailwind
const CheckoutInput = ({ label, id, ...props }: any) => (
  <div className="mb-4">
    <label htmlFor={id} className="mb-1.5 block font-medium text-gray-700 dark:text-gray-300">
      {label}
    </label>
    <input
      id={id}
      className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 shadow-sm
                 focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500
                 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
      {...props}
    />
  </div>
);

// Order Summary Component
const OrderSummary = () => {
  // 2. Get live data from CartContext
  const { totalPrice } = useCart();

  const tax = totalPrice * 0.05; // 5% tax
  const shipping = totalPrice > 0 ? 5.00 : 0; // 5.00 shipping if cart not empty
  const total = totalPrice + tax + shipping;

  return (
    <aside className="sticky top-24 w-full self-start rounded-lg border border-gray-200 bg-gray-50 p-6 dark:border-gray-700 dark:bg-gray-800">
      <h2 className="border-b border-gray-300 pb-3 text-xl font-semibold text-gray-900 dark:border-gray-600 dark:text-white">
        Order Summary
      </h2>
      
      <div className="mt-5 space-y-3 text-base text-gray-700 dark:text-gray-300">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span className="font-medium text-gray-900 dark:text-white">${totalPrice.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping</span>
          <span className="font-medium text-gray-900 dark:text-white">${shipping.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Tax (5%)</span>
          <span className="font-medium text-gray-900 dark:text-white">${tax.toFixed(2)}</span>
        </div>
      </div>

      <div className="mt-5 flex justify-between border-t border-gray-300 pt-5 text-lg font-bold text-gray-900 dark:border-gray-600 dark:text-white">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>
    </aside>
  );
};

// Main Checkout Page
export default function CheckoutPage() {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Placing order...");
    navigate('/order-success'); // Redirect to success page
  };

  return (
    <div className="checkout-page mx-auto max-w-6xl px-5 py-10">
      <h1 className="mb-8 text-3xl font-bold text-gray-900 dark:text-white">Checkout</h1>
      
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-10 md:flex-row">
          
          {/* 1. Shipping Details Form */}
          <main className="flex-grow text-gray-900 dark:text-white">
            <h2 className="mb-5 text-2xl font-semibold">Shipping Address</h2>
            <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
              <CheckoutInput id="firstName" label="First Name" placeholder="John" />
              <CheckoutInput id="lastName" label="Last Name" placeholder="Doe" />
            </div>
            <CheckoutInput id="address" label="Address" placeholder="123 Main St" />
            <CheckoutInput id="city" label="City" placeholder="Anytown" />
            <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
              <CheckoutInput id="state" label="State" placeholder="CA" />
              <CheckoutInput id="zip" label="ZIP Code" placeholder="12345" />
            </div>
            <CheckoutInput id="phone" label="Phone Number" placeholder="+1 234-567-890" />

            {/* Payment Section (Simplified) */}
            <h2 className="mb-5 mt-8 text-2xl font-semibold">Payment Details</h2>
            <CheckoutInput id="card" label="Card Number" placeholder="**** **** **** ****" />
            <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
              <CheckoutInput id="expiry" label="MM/YY" placeholder="MM/YY" />
              <CheckoutInput id="cvc" label="CVC" placeholder="123" />
            </div>
          </main>

          {/* 2. Order Summary Column */}
          <div className="w-full flex-shrink-0 md:w-[400px]">
            <OrderSummary />
            <button 
              type="submit"
              className="mt-5 w-full cursor-pointer rounded-lg bg-green-600 py-4 px-4 text-lg font-semibold text-white transition-colors hover:bg-green-700"
            >
              Place Order
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}