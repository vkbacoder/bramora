import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';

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
          {/* You can add a category name here */}
          <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>
            {product.name}
          </h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '18px', fontWeight: 700, color: '#059669' /* green-600 */ }}>
              ${product.price.toFixed(2)}
            </span>
            {product.rating && (
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Icon icon="mdi:star" style={{ color: '#f59e0b' /* amber-500 */ }} />
                {product.rating.toFixed(1)}
              </span>
            )}
          </div>
        </div>
      </Link>
      <button style={{
        width: '100%',
        padding: '12px',
        background: '#d1fae5' /* green-100 */,
        color: '#065f46' /* green-800 */,
        border: 'none',
        cursor: 'pointer',
        fontWeight: 600,
        fontSize: '14px',
      }}>
        Add to Cart
      </button>
    </div>
  );
}