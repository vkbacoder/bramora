import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { Icon } from '@iconify/react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void; // Function to close the menu
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    onClose();
    navigate('/'); // Navigate to home after logout
  };

  const handleLinkClick = (path: string) => {
    onClose();
    navigate(path);
  };

  // --- Tailwind Classes ---

  // Main menu container
  const menuClasses = `
    fixed top-0 left-0 z-[1001] flex h-full w-[280px] flex-col
    bg-white p-5 shadow-lg transition-transform duration-300 ease-out
    dark:bg-gray-800 dark:text-gray-200
    ${isOpen ? 'translate-x-0' : '-translate-x-full'}
  `;

  // Backdrop
  const backdropClasses = `
    fixed top-0 left-0 z-[1000] h-full w-full
    bg-black bg-opacity-50 transition-opacity duration-300 ease-out
    ${isOpen ? 'visible opacity-100' : 'invisible opacity-0'}
  `;

  // Style for all menu links
  const linkClasses = `
    flex w-full cursor-pointer items-center justify-between
    border-b border-gray-100 bg-none p-4 text-left text-lg
    font-medium text-gray-700 dark:border-gray-700 dark:text-gray-200
    dark:hover:bg-gray-700
  `;

  return (
    <>
      {/* Backdrop */}
      <div className={backdropClasses} onClick={onClose} />
      
      {/* Menu Drawer */}
      <div className={menuClasses}>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Brahmos</h2>
          <button onClick={onClose} className="text-gray-600 dark:text-gray-300">
            <Icon icon="mdi:close" fontSize={28} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-grow">
          <ul className="list-none p-0">
            <li>
              <button onClick={() => handleLinkClick('/')} className={linkClasses}>
                <span>Home</span>
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick('/shop')} className={linkClasses}>
                <span>Shop</span>
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick('/about')} className={linkClasses}>
                <span>About</span>
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick('/cart')} className={linkClasses}>
                <span>Cart</span>
                <span className="font-semibold text-green-600">({cartCount})</span>
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick('/wishlist')} className={linkClasses}>
                <span>Wishlist</span>
                <span className="font-semibold text-gray-500 dark:text-gray-400">(0)</span>
              </button>
            </li>
          </ul>
        </nav>

        {/* Auth Links (pushed to bottom) */}
        <div className="mt-6">
          {user ? (
            <>
              <button onClick={() => handleLinkClick('/profile')} className={linkClasses}>
                <span>Profile</span>
              </button>
              <button onClick={handleLogout} className={linkClasses}>
                <span>Logout</span>
              </button>
            </>
          ) : (
            <button onClick={() => handleLinkClick('/signin')} className={linkClasses}>
              <span>Sign In / Register</span>
            </button>
          )}
        </div>
      </div>
    </>
  );
}