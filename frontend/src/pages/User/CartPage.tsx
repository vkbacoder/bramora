import { Link } from 'react-router-dom';
import CartItem from '../../components/User/CartItem';
import { Product } from '../../components/User/ProductCard';

// Dummy data for now. This will come from a CartContext later.
const dummyCartItems: (Product & { quantity: number })[] = [
  { id: 1, name: 'Seasoned Carrot', price: 10.00, imageUrl: '/images/products/1.png', rating: 5, quantity: 2 },
  { id: 3, name: 'Seasoned Mint', price: 12.00, imageUrl: '/images/products/3.png', rating: 5, quantity: 1 },
];

export default function CartPage() {
  const subtotal = dummyCartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.05; // 5% tax
  const total = subtotal + tax;

  return (
    <div className="cart-page" style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '32px', fontWeight: 700, marginBottom: '30px' }}>Your Cart</h1>
      
      {dummyCartItems.length === 0 ? (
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
        // 1. Add responsive class here
        <div 
          className="md:flex-row" 
          style={{ 
            display: 'flex', 
            flexDirection: 'column', // Mobile-first: stack column
            // md: { flexDirection: 'row' }, // <-- This line was removed
            gap: '40px' 
          }}
        >
          {/* Cart Items List */}
          <div style={{ flexGrow: 1 }}>
            {dummyCartItems.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          {/* Order Summary */}
          <aside 
            // 2. Add responsive class here
            className="md:w-[350px]" 
            style={{ 
              width: '100%', // Mobile-first: full width
              // md: { width: '350px' }, // <-- This line was removed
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
              <span style={{ fontWeight: 500 }}>${subtotal.toFixed(2)}</span>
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
              <span>${total.toFixed(2)}</span>
            </div>
            <button style={{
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
            }}>
              Proceed to Checkout
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}