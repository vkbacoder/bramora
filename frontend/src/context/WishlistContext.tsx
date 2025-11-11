import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product } from '../components/User/ProductCard';

// Define what the context will provide
interface WishlistContextType {
  wishlistItems: Product[];
  addOrRemoveFromWishlist: (product: Product) => void;
  isInWishlist: (productId: string | number) => boolean;
  wishlistCount: number;
}

// Create the context
const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

// Helper function to get wishlist from localStorage
const getInitialWishlist = (): Product[] => {
  try {
    const storedWishlist = localStorage.getItem('wishlist');
    return storedWishlist ? JSON.parse(storedWishlist) : [];
  } catch (error) {
    console.error("Failed to parse wishlist from localStorage", error);
    return [];
  }
};

// Create the Provider component
export function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlistItems, setWishlistItems] = useState<Product[]>(getInitialWishlist);

  // Update localStorage whenever wishlistItems changes
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  // --- Wishlist Functions ---

  const addOrRemoveFromWishlist = (product: Product) => {
    setWishlistItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        // Remove item if it already exists
        return prevItems.filter(item => item.id !== product.id);
      } else {
        // Add new item to wishlist
        return [...prevItems, product];
      }
    });
  };

  const isInWishlist = (productId: string | number) => {
    return wishlistItems.some(item => item.id === productId);
  };

  // --- Calculated Values ---

  const wishlistCount = wishlistItems.length;

  // --- Provide the context value ---
  const value = {
    wishlistItems,
    addOrRemoveFromWishlist,
    isInWishlist,
    wishlistCount,
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

// Create a custom hook to easily use the context
export function useWishlist() {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}