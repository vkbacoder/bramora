import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product } from '../components/User/ProductCard';

// Define what a cart item looks like
export interface CartItem extends Product {
  quantity: number;
}

// Define what the context will provide
interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, quantity: number) => void;
  updateQuantity: (productId: string | number, quantity: number) => void;
  removeFromCart: (productId: string | number) => void;
  cartCount: number;
  totalPrice: number;
}

// Create the context
const CartContext = createContext<CartContextType | undefined>(undefined);

// Helper function to get cart from localStorage
const getInitialCart = (): CartItem[] => {
  try {
    const storedCart = localStorage.getItem('cart');
    return storedCart ? JSON.parse(storedCart) : [];
  } catch (error) {
    console.error("Failed to parse cart from localStorage", error);
    return [];
  }
};

// Create the Provider component
export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>(getInitialCart);

  // Update localStorage whenever cartItems changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // --- Cart Functions ---

  const addToCart = (product: Product, quantity: number) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        // Update quantity if item already exists
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // Add new item to cart
        return [...prevItems, { ...product, quantity }];
      }
    });
  };

  const updateQuantity = (productId: string | number, quantity: number) => {
    setCartItems(prevItems => {
      if (quantity <= 0) {
        // Remove item if quantity is zero or less
        return prevItems.filter(item => item.id !== productId);
      }
      return prevItems.map(item =>
        item.id === productId ? { ...item, quantity } : item
      );
    });
  };

  const removeFromCart = (productId: string | number) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  // --- Calculated Values ---

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  
  const totalPrice = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  // --- Provide the context value ---
  const value = {
    cartItems,
    addToCart,
    updateQuantity,
    removeFromCart,
    cartCount,
    totalPrice,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

// Create a custom hook to easily use the context
export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}