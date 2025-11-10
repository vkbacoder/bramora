import { Link } from 'react-router-dom';
import ProductCard, { Product } from '../../components/User/ProductCard';

// Dummy data for now. This will come from a WishlistContext later.
const dummyWishlistItems: Product[] = [
  { id: 3, name: 'Seasoned Mint', price: 12.00, imageUrl: '/images/products/3.png', rating: 5 },
  { id: 7, name: 'Fresh Lemon', price: 7.00, imageUrl: '/images/products/7.png', rating: 3 },
];

export default function WishlistPage() {
  return (
    <div className="wishlist-page" style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '32px', fontWeight: 700, marginBottom: '30px' }}>Your Wishlist</h1>
      
      {dummyWishlistItems.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', background: '#f9f9f9', borderRadius: '8px' }}>
          <h2 style={{ fontSize: '24px', color: '#555' }}>Your wishlist is empty.</h2>
          <p style={{ marginTop: '10px' }}>Products you save for later will appear here.</p>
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
            Browse Products
          </Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '24px' }}>
          {dummyWishlistItems.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}