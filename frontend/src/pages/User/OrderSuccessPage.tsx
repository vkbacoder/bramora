import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';

export default function OrderSuccessPage() {
  // In a real app, you might get the order ID from the URL or state
  const orderId = "BMS-12345XYZ";

  return (
    <div className="order-success-page" style={{ 
      padding: '60px 20px', 
      maxWidth: '800px', 
      margin: '40px auto', 
      textAlign: 'center',
      background: '#f9f9f9',
      borderRadius: '12px',
      border: '1px solid #eee'
    }}>
      
      <Icon 
        icon="mdi:check-decagram" 
        style={{ fontSize: '80px', color: '#059669' /* green-600 */, marginBottom: '20px' }} 
      />
      
      <h1 style={{ fontSize: '32px', fontWeight: 700, marginBottom: '16px' }}>
        Thank You For Your Order!
      </h1>
      
      <p style={{ fontSize: '18px', color: '#555', lineHeight: 1.6, marginBottom: '30px' }}>
        Your order has been placed successfully. A confirmation email has been sent to you.
      </p>
      
      <div style={{ 
        background: 'white', 
        padding: '20px', 
        borderRadius: '8px', 
        border: '1px dashed #ccc', 
        display: 'inline-block',
        marginBottom: '40px'
      }}>
        <span style={{ fontSize: '16px', color: '#333' }}>Your Order ID is:</span>
        <br />
        <strong style={{ fontSize: '20px', color: '#000', marginTop: '8px', display: 'block' }}>
          {orderId}
        </strong>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
        <Link 
          to="/shop" 
          style={{ 
            padding: '12px 24px', 
            background: '#eee', 
            color: '#333', 
            textDecoration: 'none', 
            fontWeight: 600, 
            borderRadius: '8px' 
          }}
        >
          Continue Shopping
        </Link>
        <Link 
          to="/profile/orders" 
          style={{ 
            padding: '12px 24px', 
            background: '#059669', 
            color: 'white', 
            textDecoration: 'none', 
            fontWeight: 600, 
            borderRadius: '8px' 
          }}
        >
          View Order History
        </Link>
      </div>

    </div>
  );
}