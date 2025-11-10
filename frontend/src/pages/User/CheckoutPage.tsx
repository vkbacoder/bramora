import {  useNavigate } from 'react-router-dom';

// Simple Input component (you can replace with your template's Input)
const CheckoutInput = ({ label, id, ...props }: any) => (
  <div style={{ marginBottom: '16px' }}>
    <label htmlFor={id} style={{ display: 'block', fontWeight: 600, marginBottom: '6px' }}>
      {label}
    </label>
    <input
      id={id}
      style={{
        width: '100%',
        padding: '12px 14px',
        border: '1px solid #ccc',
        borderRadius: '8px',
        fontSize: '16px',
      }}
      {...props}
    />
  </div>
);

// Order Summary Component
const OrderSummary = () => {
  // In a real app, you'd get these values from CartContext
  const subtotal = 22.00;
  const tax = 1.10;
  const shipping = 5.00;
  const total = subtotal + tax + shipping;

  return (
    <aside style={{ 
      width: '100%', 
      background: '#f9f9f9', 
      border: '1px solid #eee', 
      borderRadius: '8px', 
      padding: '24px',
      alignSelf: 'flex-start',
      position: 'sticky', 
      top: '100px' 
    }}>
      <h2 style={{ fontSize: '22px', fontWeight: 600, borderBottom: '1px solid #ddd', paddingBottom: '12px' }}>
        Order Summary
      </h2>
      <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', fontSize: '16px' }}>
        <span>Subtotal</span>
        <span style={{ fontWeight: 500 }}>${subtotal.toFixed(2)}</span>
      </div>
      <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'space-between', fontSize: '16px' }}>
        <span>Tax (5%)</span>
        <span style={{ fontWeight: 500 }}>${tax.toFixed(2)}</span>
      </div>
      <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'space-between', fontSize: '16px' }}>
        <span>Shipping</span>
        <span style={{ fontWeight: 500 }}>${shipping.toFixed(2)}</span>
      </div>
      <div style={{ 
        marginTop: '20px', 
        paddingTop: '20px', 
        borderTop: '1px solid #ddd', 
        display: 'flex', 
        justifyContent: 'space-between', 
        fontSize: '20px', 
        fontWeight: 700 
      }}>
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
    <div className="checkout-page" style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '32px', fontWeight: 700, marginBottom: '30px' }}>Checkout</h1>
      
      <form onSubmit={handleSubmit}>
        <div 
          // 1. ADDED responsive class here
          className="md:flex-row" 
          style={{ 
            display: 'flex', 
            flexDirection: 'column', // Mobile-first
            // md: { flexDirection: 'row' }, // <-- REMOVED
            gap: '40px' 
          }}
        >
          {/* 1. Shipping Details Form */}
          <main style={{ flexGrow: 1 }}>
            <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '20px' }}>Shipping Address</h2>
            <div style={{ display: 'flex', gap: '16px' }}>
              <CheckoutInput id="firstName" label="First Name" placeholder="John" style={{ flex: 1 }} />
              <CheckoutInput id="lastName" label="Last Name" placeholder="Doe" style={{ flex: 1 }} />
            </div>
            <CheckoutInput id="address" label="Address" placeholder="123 Main St" />
            <CheckoutInput id="city" label="City" placeholder="Anytown" />
            <div style={{ display: 'flex', gap: '16px' }}>
              <CheckoutInput id="state" label="State" placeholder="CA" style={{ flex: 1 }} />
              <CheckoutInput id="zip" label="ZIP Code" placeholder="12345" style={{ flex: 1 }} />
            </div>
            <CheckoutInput id="phone" label="Phone Number" placeholder="+1 234-567-890" />

            {/* Payment Section (Simplified) */}
            <h2 style={{ fontSize: '24px', fontWeight: 600, margin: '30px 0 20px 0' }}>Payment Details</h2>
            <CheckoutInput id="card" label="Card Number" placeholder="**** **** **** ****" />
            <div style={{ display: 'flex', gap: '16px' }}>
              <CheckoutInput id="expiry" label="MM/YY" placeholder="MM/YY" style={{ flex: 1 }} />
              <CheckoutInput id="cvc" label="CVC" placeholder="123" style={{ flex: 1 }} />
            </div>
          </main>

          {/* 2. Order Summary Column */}
          <div 
            // 2. ADDED responsive class here
            className="md:w-[400px]"
            style={{ 
              width: '100%', // Mobile-first
              // md: { width: '400px' }, // <-- REMOVED
              flexShrink: 0 
            }}
          >
            <OrderSummary />
            <button 
              type="submit"
              style={{
                width: '100%',
                padding: '16px',
                marginTop: '20px',
                background: '#059669',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '18px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Place Order
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}