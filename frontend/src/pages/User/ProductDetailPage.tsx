import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { useCart } from '../../context/CartContext'; 
import { useWishlist } from '../../context/WishlistContext';
import { getProduct } from '../../api/products';
import { Product } from '../../types/product';
import Loader from '../../components/Common/Loader';

// Extend Product interface locally if needed for UI-specific logic (e.g. mock images)
interface ProductDetail extends Product {
  stock?: number;
  images?: string[];
}

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState('');
  
  const { addToCart } = useCart(); 
  const { addOrRemoveFromWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const response = await getProduct(Number(id));
        const fetchedProduct = response.data;
        
        // Adapt backend data to UI expectations (mocking missing fields for now)
        const adaptedProduct: ProductDetail = {
          ...fetchedProduct,
          stock: 50, // Mock stock
          images: [fetchedProduct.image_url || '/images/product/1.png', '/images/product/1-thumb-2.png', '/images/product/1-thumb-3.png'] // Mock gallery
        };

        setProduct(adaptedProduct);
        setActiveImage(adaptedProduct.images![0]);
      } catch (err) {
        console.error("Failed to fetch product", err);
        setError("Failed to load product.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, quantity);
    alert(`${quantity} ${product.name} added to cart!`);
  };

  const incrementQuantity = () => setQuantity(q => q + 1);
  const decrementQuantity = () => setQuantity(q => (q > 1 ? q - 1 : 1));

  const isWishlisted = product ? isInWishlist(product.id) : false;

  const handleWishlistToggle = () => {
    if (product) {
      addOrRemoveFromWishlist(product);
    }
  };

  if (loading) return <div className="flex h-screen items-center justify-center"><Loader /></div>;
  if (error) return <div className="flex h-screen items-center justify-center text-red-500">{error}</div>;

  if (!product) {
    return (
      <div className="py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Product not found.
        </h2>
        <Link to="/shop" className="mt-4 inline-block text-lg text-green-600 hover:underline dark:text-green-400">
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="product-detail-page mx-auto max-w-6xl px-5 py-10">
      
      {/* Breadcrumbs */}
      <nav className="mb-5 text-sm text-gray-500 dark:text-gray-400">
        <Link to="/" className="hover:underline">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/shop" className="hover:underline">Shop</Link>
        <span className="mx-2">/</span>
        <span className="font-medium text-gray-800 dark:text-white">{product.name}</span>
      </nav>

      {/* Main Content (2-column layout) */}
      <div className="flex flex-col gap-10 md:flex-row">

        {/* 1. Image Gallery */}
        <div className="product-images flex-1 md:w-1/2">
          <div className="main-image mb-4 overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700">
            <img 
              src={activeImage || product.image_url} 
              alt={product.name} 
              className="h-auto w-full object-cover" 
            />
          </div>
          <div className="thumbnails flex gap-3">
            {product.images?.map((img, index) => (
              <img 
                key={index} 
                src={img} 
                alt={`thumbnail ${index + 1}`}
                onClick={() => setActiveImage(img)}
                className={`h-20 w-20 cursor-pointer rounded-lg border-2 object-cover
                  ${activeImage === img ? 'border-green-600' : 'border-gray-200 dark:border-gray-700'}
                `}
              />
            ))}
          </div>
        </div>

        {/* 2. Product Info & Actions */}
        <div className="product-info flex-1 md:w-1/2">
          <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">{product.name}</h1>
          
          <div className="my-4 flex items-center gap-2">
            <span className="flex items-center text-amber-500">
              <Icon icon="mdi:star" />
              <Icon icon="mdi:star" />
              <Icon icon="mdi:star" />
              <Icon icon="mdi:star" />
              <Icon icon="mdi:star" />
            </span>
            <span className="ml-2 text-gray-700 dark:text-gray-300">({product.rating?.toFixed(1) || '0.0'})</span>
          </div>
          
          <div className="mb-5 text-3xl font-bold text-green-600 dark:text-green-400">
            ${product.price.toFixed(2)}
          </div>
          
          <p className="mb-8 leading-relaxed text-gray-600 dark:text-gray-300">
            {product.description || 'No description available.'}
          </p>
          
          {/* Actions */}
          <div className="flex flex-wrap items-center gap-5">
            {/* Quantity */}
            <div className="flex items-center rounded-lg border border-gray-300 dark:border-gray-600">
              <button onClick={decrementQuantity} className="cursor-pointer border-none bg-transparent p-3 text-lg text-gray-700 dark:text-gray-200">-</button>
              <span className="min-w-[40px] px-2 text-center text-lg font-semibold text-gray-900 dark:text-white">
                {quantity}
              </span>
              <button onClick={incrementQuantity} className="cursor-pointer border-none bg-transparent p-3 text-lg text-gray-700 dark:text-gray-200">+</button>
            </div>
            
            {/* Add to Cart Button */}
            <button 
              onClick={handleAddToCart} 
              className="flex-grow cursor-pointer rounded-lg bg-green-600 px-7 py-3.5 text-lg font-semibold text-white transition-colors hover:bg-green-700"
            >
              Add to Cart
            </button>
          </div>

          {/* 4. UPDATED: Wishlist Button */}
          <button 
            onClick={handleWishlistToggle}
            className={`mt-5 flex cursor-pointer items-center gap-2 border-none bg-transparent 
                        text-base transition-colors
                        ${isWishlisted 
                          ? 'font-semibold text-red-500 hover:text-red-600' 
                          : 'text-gray-600 hover:text-green-600 dark:text-gray-400 dark:hover:text-green-400'
                        }`}
          >
            <Icon icon={isWishlisted ? "mdi:heart" : "mdi:heart-outline"} fontSize={20} /> 
            {isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
          </button>

          {/* Meta Info */}
          <div className="mt-8 border-t border-gray-200 pt-5 text-gray-600 dark:border-gray-700 dark:text-gray-400">
            <p className="my-2">
              <strong className="font-medium text-gray-800 dark:text-white">Category: </strong> 
              {product.category || 'Uncategorized'}
            </p>
            <p className="my-2">
              <strong className="font-medium text-gray-800 dark:text-white">Stock: </strong> 
              {product.stock && product.stock > 0 ? 'In Stock' : 'Out of Stock'}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}