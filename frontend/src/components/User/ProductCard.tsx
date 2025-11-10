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
    <div className="product-card" style={{
      border: '1px solid #eee',
      borderRadius: '8px',
      background: 'white',
      boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
      overflow: 'hidden',
      transition: 'box-shadow 0.3s ease',
    }}>
      <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          style={{ width: '100%', height: '200px', objectFit: 'cover' }}
        />
        <div style={{ padding: '16px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>
            {product.name}
          </h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '18px', fontWeight: 700, color: '#059669' }}>
              ${product.price.toFixed(2)}
            </span>
            {product.rating && (
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Icon icon="mdi:star" style={{ color: '#f59e0b' }} />
                {product.rating.toFixed(1)}
              </span>
            )}
          </div>
        </div>
      </Link>
      
      {/* 4. Attach the handleAddToCart function to the button */}
      <button 
        onClick={handleAddToCart}
        style={{
          width: '100%',
          padding: '12px',
          background: '#d1fae5', /* green-100 */
          color: '#065f46', /* green-800 */
          border: 'none',
          cursor: 'pointer',
          fontWeight: 600,
          fontSize: '14px',
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}