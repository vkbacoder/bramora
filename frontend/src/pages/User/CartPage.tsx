import { Link, useNavigate } from 'react-router-dom';
import CartItem from '../../components/User/CartItem';
import { useCart } from '../../context/CartContext'; // 1. Import useCart

export default function CartPage() {
  // 2. Get live data and cart count from the context
  const { cartItems, totalPrice, cartCount } = useCart();
  const navigate = useNavigate();

  // You can set tax/shipping as constants or state
  const tax = totalPrice * 0.05; // 5% tax
  // Shipping could be a flat rate, or calculated
  const shipping = totalPrice > 0 ? 5.00 : 0; 
  const total = totalPrice + tax + shipping;

  const handleCheckout = () => {
    navigate('/checkout');
  };

  return (
    <div className="cart-page" style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* 3. Use dynamic cartCount */}
      <h1 style={{ fontSize: '32px', fontWeight: 700, marginBottom: '30px' }}>
        Your Cart ({cartCount} {cartCount === 1 ? 'item' : 'items'})
      </h1>
      
      {/* 4. Check cartItems.length */}
      {cartItems.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', background: '#f9f9f9', borderRadius: '8px' }}>
          <h2 style={{ fontSize: '24px', color: '#555' }}>Your cart is empty.</h2>
          <Link 
            to="/shop" 
            style={{ 
              display: 'inline-block', 
              marginTop: '20px', 
              padding: '12px 24px', 
              background: '#059669', 
              color: 'white', 
              textDecoration: 'none', 
              fontWeight: 600, 
              borderRadius: '8px' 
            }}
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div 
          className="md:flex-row" 
          style={{ 
            display: 'flex', 
            flexDirection: 'column',
            gap: '40px' 
          }}
        >
          {/* Cart Items List */}
          <div style={{ flexGrow: 1 }}>
            {/* 5. Map over live cartItems from context */}
            {cartItems.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          {/* Order Summary */}
          <aside 
            className="md:w-[350px]" 
            style={{ 
              width: '100%', 
              flexShrink: 0, 
              background: '#f9f9f9', 
              border: '1px solid #eee', 
              borderRadius: '8px', 
              padding: '24px',
              alignSelf: 'flex-start'
            }}
          >
            <h2 style={{ fontSize: '22px', fontWeight: 600, borderBottom: '1px solid #ddd', paddingBottom: '12px' }}>
              Order Summary
            </h2>
            <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', fontSize: '16px' }}>
              <span>Subtotal</span>
              {/* 6. Use live totalPrice from context */}
              <span style={{ fontWeight: 500 }}>${totalPrice.toFixed(2)}</span>
            </div>
            <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'space-between', fontSize: '16px' }}>
              <span>Shipping</span>
              <span style={{ fontWeight: 500 }}>${shipping.toFixed(2)}</span>
            </div>
            <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'space-between', fontSize: '16px' }}>
              <span>Tax (5%)</span>
              <span style={{ fontWeight: 500 }}>${tax.toFixed(2)}</span>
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
              {/* 7. Use calculated total */}
              <span>${total.toFixed(2)}</span>
            </div>
            <button 
              onClick={handleCheckout} // 8. Add click handler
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
              Proceed to Checkout
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}