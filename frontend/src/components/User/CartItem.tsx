import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { Product } from './ProductCard'; // Assuming you exported this type

// We'll add the cart-specific data like quantity
interface CartItemProps {
  item: Product & { quantity: number };
  // We will add functions later like onUpdateQuantity, onRemove
}

export default function CartItem({ item }: CartItemProps) {
  const subtotal = item.price * item.quantity;

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      padding: '16px 0',
      borderBottom: '1px solid #eee'
    }}>
      {/* Product Image & Name */}
      <img 
        src={item.imageUrl || '/images/products/1.png'} 
        alt={item.name} 
        style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }} 
      />
      <div style={{ flexGrow: 1 }}>
        <Link to={`/product/${item.id}`} style={{ textDecoration: 'none' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#333' }}>
            {item.name}
          </h3>
        </Link>
        <span style={{ fontSize: '14px', color: '#777' }}>
          Price: ${item.price.toFixed(2)}
        </span>
      </div>

      {/* Quantity Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid #ccc', borderRadius: '8px' }}>
        <button style={{ background: 'none', border: 'none', padding: '8px 12px', cursor: 'pointer', fontSize: '18px' }}>-</button>
        <span style={{ padding: '8px', fontWeight: 600, minWidth: '30px', textAlign: 'center' }}>
          {item.quantity}
        </span>
        <button style={{ background: 'none', border: 'none', padding: '8px 12px', cursor: 'pointer', fontSize: '18px' }}>+</button>
      </div>

      {/* Subtotal */}
      <div style={{ width: '100px', textAlign: 'right', fontWeight: 700, fontSize: '18px' }}>
        ${subtotal.toFixed(2)}
      </div>

      {/* Remove Button */}
      <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px' }}>
        <Icon icon="mdi:delete" fontSize={24} style={{ color: '#ef4444' /* red-500 */ }} />
      </button>
    </div>
  );
}