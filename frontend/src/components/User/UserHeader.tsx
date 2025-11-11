import { Link } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext'; // 1. Import useWishlist
import { Icon } from '@iconify/react';
import MobileMenu from './MobileMenu';
import UserThemeToggle from './UserThemeToggle';
import SearchModal from './SearchModal';

export default function UserHeader() {
  const { user, logout } = useAuth();
  const { cartCount } = useCart(); 
  const { wishlistCount } = useWishlist(); // 2. Get the dynamic wishlist count
  
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Effect to close desktop dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownRef]);

  // Reusable classes for desktop dropdown items
  const dropdownItemClasses = "block w-full text-left px-3 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700";

  return (
    <>
      <header className="user-header sticky top-0 z-50 border-b border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
        <div className="container mx-auto flex items-center justify-between">
          
          {/* Hamburger Icon (Mobile Only) */}
          <button 
            className="text-gray-800 dark:text-gray-200 lg:hidden"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Icon icon="mdi:menu" fontSize={28} />
          </button>

          {/* Logo */}
          <Link to="/" className="text-2xl font-extrabold text-gray-900 dark:text-white">
            Brahmos
          </Link>

          {/* Desktop Navigation (Desktop Only) */}
          <nav className="hidden flex-1 justify-center lg:flex">
            <ul className="flex gap-6">
              <li>
                <Link to="/" className="font-medium text-gray-600 hover:text-green-600 dark:text-gray-300 dark:hover:text-green-400">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="font-medium text-gray-600 hover:text-green-600 dark:text-gray-300 dark:hover:text-green-400">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/about" className="font-medium text-gray-600 hover:text-green-600 dark:text-gray-300 dark:hover:text-green-400">
                  About
                </Link>
              </li>
            </ul>
          </nav>

          {/* Icons (Right Side) */}
          <div className="header-icons flex items-center gap-3 sm:gap-5 text-gray-700 dark:text-gray-200">
            
            <button 
              className="flex"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search"
            >
              <Icon icon="mdi:search" fontSize={24} />
            </button>
            
            <UserThemeToggle />
            
            <Link to="/wishlist" className="flex items-center gap-1 no-underline">
              <Icon icon="mdi:heart-outline" fontSize={24} />
              {/* 3. Use the dynamic wishlistCount */}
              <span className="hidden font-semibold sm:block">({wishlistCount})</span>
            </Link>

            <Link to="/cart" className="flex items-center gap-1 no-underline">
              <Icon icon="mdi:cart-outline" fontSize={24} />
              <span className="hidden font-semibold sm:block">({cartCount})</span>
            </Link>
            
            {/* Desktop-Only Auth Links (Profile Dropdown / Sign In) */}
            <div className="hidden items-center gap-5 lg:flex">
              {user ? (
                // If logged in, show profile dropdown
                <div className="profile-dropdown relative" ref={dropdownRef}>
                  <button 
                    onClick={() => setIsProfileOpen(!isProfileOpen)} 
                    className="flex"
                  >
                    <Icon icon="mdi:account-circle" fontSize={28} />
                  </button>

                  {/* Dropdown Menu */}
                  {isProfileOpen && (
                    <div 
                      className="dropdown-menu absolute right-0 top-11 z-10 w-40 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-800"
                    >
                      <ul className="p-2">
                        <li>
                          <Link 
                            to="/profile" 
                            onClick={() => setIsProfileOpen(false)} 
                            className={dropdownItemClasses}
                          >
                            Profile
                          </Link>
                        </li>
                        <li>
                          <button 
                            onClick={() => { logout(); setIsProfileOpen(false); }} 
                            className={dropdownItemClasses}
                          >
                            Logout
                          </button>
                        </li>
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                // If logged out, show Sign In link
                <Link 
                  to="/signin" 
                  className="text-gray-700 no-underline dark:text-gray-200 font-semibold"
                >
                  Sign In
                </Link>
              )}
            </div>
            
          </div>
        </div>
      </header>

      {/* Render the Mobile Menu */}
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      {/* Render the SearchModal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}