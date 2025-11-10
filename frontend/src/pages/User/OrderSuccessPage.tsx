import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';

export default function OrderSuccessPage() {
  // In a real app, you might get the order ID from the URL or state
  const orderId = "BMS-12345XYZ";

  return (
    <div className="order-success-page mx-auto my-10 max-w-3xl rounded-lg border border-gray-200
                   bg-gray-50 p-8 text-center sm:p-12 dark:border-gray-700 dark:bg-gray-800">
      
      <Icon 
        icon="mdi:check-decagram" 
        className="mb-5 text-7xl text-green-600 dark:text-green-500"
      />
      
      <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">
        Thank You For Your Order!
      </h1>
      
      <p className="mb-8 text-lg leading-relaxed text-gray-600 dark:text-gray-300">
        Your order has been placed successfully. A confirmation email has been sent to you.
      </p>
      
      <div className="mb-10 inline-block rounded-lg border border-dashed border-gray-400 bg-white 
                      p-5 dark:border-gray-600 dark:bg-gray-700">
        <span className="text-base text-gray-700 dark:text-gray-300">Your Order ID is:</span>
        <strong className="mt-2 block text-xl font-bold text-gray-900 dark:text-white">
          {orderId}
        </strong>
      </div>

      <div className="flex flex-col justify-center gap-4 sm:flex-row">
        <Link 
          to="/shop" 
          className="rounded-lg bg-gray-200 px-6 py-3 font-semibold text-gray-800
                     no-underline transition-colors hover:bg-gray-300
                     dark:bg-gray-600 dark:text-white dark:hover:bg-gray-500"
        >
          Continue Shopping
        </Link>
        <Link 
          to="/profile/orders" 
          className="rounded-lg bg-green-600 px-6 py-3 font-semibold text-white
                     no-underline transition-colors hover:bg-green-700
                     dark:bg-green-700 dark:hover:bg-green-800"
        >
          View Order History
        </Link>
      </div>

    </div>
  );
}