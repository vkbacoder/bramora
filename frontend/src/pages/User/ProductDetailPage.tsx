import  { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { Product } from '../../components/User/ProductCard'; // Import the type
// import { useCart } from '../../context/CartContext'; // We will add this later

// --- Dummy Data ---
// In a real app, you'd fetch this from your API based on the `id`
const dummyProductsList: (Product & { description: string, category: string, stock: number, images: string[] })[] = [
  { 
    id: 1, 
    name: 'Seasoned Carrot', 
    price: 10.00, 
    imageUrl: '/images/products/1.png', 
    rating: 5,
    description: 'A delicious and fresh seasoned carrot, sourced directly from local farmers. Perfect for salads, roasting, or as a healthy snack. 100% organic and packed with vitamins.',
    category: 'Vegetables',
    stock: 50,
    images: [
      '/images/products/1.png',
      '/images/products/1-thumb-2.png', // Placeholder thumbnail
      '/images/products/1-thumb-3.png', // Placeholder thumbnail
    ]
  },
  // ... add other products from your ShopPage dummy data
];
// --- End Dummy Data ---

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>(); // Get product ID from URL
  const [product, setProduct] = useState<typeof dummyProductsList[0] | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState('');
  // const { addToCart } = useCart(); // For when you build CartContext

  useEffect(() => {
    // --- Simulate API Fetch ---
    setLoading(true);
    setTimeout(() => {
      // Find the product in our dummy list
      const foundProduct = dummyProductsList.find(p => p.id.toString() === id);
      if (foundProduct) {
        setProduct(foundProduct);
        setActiveImage(foundProduct.images[0]); // Set the default large image
      }
      setLoading(false);
    }, 300); // Simulate network delay
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    // addToCart(product, quantity); // This will be the real logic
    console.log(`Added ${quantity} of ${product.name} to cart`);
    alert(`${quantity} ${product.name} added to cart!`);
  };

  const incrementQuantity = () => setQuantity(q => q + 1);
  const decrementQuantity = () => setQuantity(q => (q > 1 ? q - 1 : 1));

  if (loading) {
    return <div style={{ padding: '60px 20px', textAlign: 'center' }}>Loading product...</div>;
  }

  if (!product) {
    return (
      <div style={{ padding: '60px 20px', textAlign: 'center' }}>
        <h2>Product not found.</h2>
        <Link to="/shop">Back to Shop</Link>
      </div>
    );
  }

  return (
    <div className="product-detail-page" style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      
      {/* Breadcrumbs */}
      <nav style={{ marginBottom: '20px', fontSize: '14px', color: '#555' }}>
        <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / <span>{product.name}</span>
      </nav>

      {/* Main Content (2-column layout) */}
      <div className="md:flex-row" style={{ 
        display: 'flex', 
        flexDirection: 'column', // Mobile-first
        gap: '40px' 
      }}>

        {/* 1. Image Gallery */}
        <div className="product-images md:w-1/2" style={{ flex: 1 }}>
          <div className="main-image" style={{ border: '1px solid #eee', borderRadius: '8px', overflow: 'hidden', marginBottom: '16px' }}>
            <img src={activeImage || product.imageUrl} alt={product.name} style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
          </div>
          <div className="thumbnails" style={{ display: 'flex', gap: '10px' }}>
            {product.images.map((img, index) => (
              <img 
                key={index} 
                src={img} 
                alt={`thumbnail ${index + 1}`}
                onClick={() => setActiveImage(img)}
                style={{ 
                  width: '80px', 
                  height: '80px', 
                  objectFit: 'cover', 
                  borderRadius: '8px', 
                  border: activeImage === img ? '2px solid #059669' : '2px solid #eee',
                  cursor: 'pointer' 
                }}
              />
            ))}
          </div>
        </div>

        {/* 2. Product Info & Actions */}
        <div className="product-info md:w-1/2" style={{ flex: 1 }}>
          <h1 style={{ fontSize: '36px', fontWeight: 700, marginBottom: '16px' }}>{product.name}</h1>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '16px 0' }}>
            <span style={{ display: 'flex', alignItems: 'center', color: '#f59e0b' }}>
              <Icon icon="mdi:star" />
              <Icon icon="mdi:star" />
              <Icon icon="mdi:star" />
              <Icon icon="mdi:star" />
              <Icon icon="mdi:star" />
              <span style={{ marginLeft: '8px', color: '#333' }}>({product.rating?.toFixed(1)})</span>
            </span>
          </div>
          
          <div style={{ fontSize: '28px', fontWeight: 700, color: '#059669', marginBottom: '20px' }}>
            ${product.price.toFixed(2)}
          </div>
          
          <p style={{ fontSize: '16px', color: '#555', lineHeight: 1.7, marginBottom: '30px' }}>
            {product.description}
          </p>
          
          {/* Actions */}
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
            {/* Quantity */}
            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ccc', borderRadius: '8px' }}>
              <button onClick={decrementQuantity} style={{ background: 'none', border: 'none', padding: '12px 16px', cursor: 'pointer', fontSize: '18px' }}>-</button>
              <span style={{ padding: '8px', fontWeight: 600, minWidth: '40px', textAlign: 'center', fontSize: '18px' }}>
                {quantity}
              </span>
              <button onClick={incrementQuantity} style={{ background: 'none', border: 'none', padding: '12px 16px', cursor: 'pointer', fontSize: '18px' }}>+</button>
            </div>
            
            {/* Add to Cart Button */}
            <button 
              onClick={handleAddToCart} 
              style={{
                padding: '14px 28px',
                background: '#059669',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '18px',
                fontWeight: 600,
                cursor: 'pointer',
                flexGrow: 1
              }}
            >
              Add to Cart
            </button>
          </div>

          {/* Wishlist Button */}
          <button style={{
            background: 'none', 
            border: 'none', 
            cursor: 'pointer', 
            marginTop: '20px', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px',
            fontSize: '16px',
            color: '#555',
          }}>
            <Icon icon="mdi:heart-outline" fontSize={20} /> Add to Wishlist
          </button>

          {/* Meta Info */}
          <div style={{ marginTop: '30px', borderTop: '1px solid #eee', paddingTop: '20px', color: '#555' }}>
            <p style={{ margin: '8px 0' }}><strong>Category:</strong> {product.category}</p>
            <p style={{ margin: '8px 0' }}><strong>Stock:</strong> {product.stock > 0 ? 'In Stock' : 'Out of Stock'}</p>
          </div>

        </div>
      </div>
    </div>
  );
}