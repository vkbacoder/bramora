import { Link } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { Icon } from '@iconify/react';
import MobileMenu from './MobileMenu';
import UserThemeToggle from './UserThemeToggle'; // 1. Import the theme toggle

export default function UserHeader() {
  const { user, logout } = useAuth();
  const { cartCount } = useCart(); 
  
  // State for desktop profile dropdown
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  // State for the mobile menu drawer
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // You can add state for a search modal here
  // const [isSearchOpen, setIsSearchOpen] = useState(false);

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

  // Reusable style for desktop dropdown items
  const dropdownButtonStyle: React.CSSProperties = {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '8px 12px',
    font: 'inherit',
    textAlign: 'left',
    width: '100%',
    display: 'block',
    textDecoration: 'none',
    color: '#333'
  };

  return (
    <>
      <header className="user-header" style={{ 
        padding: '16px', 
        borderBottom: '1px solid #eee', 
        position: 'sticky', 
        top: 0, 
        background: 'white', 
        zIndex: 900 
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          
          {/* Hamburger Icon (Mobile Only) */}
          <button 
            className="lg:hidden"
            onClick={() => setIsMobileMenuOpen(true)}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <Icon icon="mdi:menu" fontSize={28} />
          </button>

          {/* Logo */}
          <Link to="/">
            <h1 style={{ fontWeight: 800, fontSize: '24px' }}>Brahmos</h1>
          </Link>

          {/* Desktop Navigation (Desktop Only) */}
          <nav className="hidden lg:flex"
            style={{ flexGrow: 1, justifyContent: 'center' }}
          >
            <ul style={{ display: 'flex', gap: '24px', listStyle: 'none' }}>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/shop">Shop</Link></li>
              <li><Link to="/about">About</Link></li>
            </ul>
          </nav>

          {/* Icons (Right Side) */}
          <div className="header-icons" style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            
            {/* 2. ADDED: Search Icon */}
            <button 
              style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}
              // onClick={() => setIsSearchOpen(true)}
              aria-label="Search"
            >
              <Icon icon="mdi:search" fontSize={24} />
            </button>
            
            {/* 3. ADDED: Theme Toggle */}
            <UserThemeToggle />
            
            <Link to="/wishlist" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'inherit', gap: '4px' }}>
              <Icon icon="mdi:heart-outline" fontSize={24} />
              <span className="hidden sm:block" style={{ fontWeight: 600 }}>(0)</span>
            </Link>

            <Link to="/cart" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'inherit', gap: '4px' }}>
              <Icon icon="mdi:cart-outline" fontSize={24} />
              <span className="hidden sm:block" style={{ fontWeight: 600 }}>({cartCount})</span>
            </Link>
            
            {/* Desktop-Only Auth Links (Profile Dropdown / Sign In) */}
            <div className="hidden lg:flex" style={{ alignItems: 'center', gap: '20px' }}>
              {user ? (
                // ... (Profile Dropdown JSX - no changes) ...
                <div className="profile-dropdown" style={{ position: 'relative' }} ref={dropdownRef}>
                  <button 
                    onClick={() => setIsProfileOpen(!isProfileOpen)} 
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}
                  >
                    <Icon icon="mdi:account-circle" fontSize={28} />
                  </button>

                  {isProfileOpen && (
                    <div 
                      className="dropdown-menu" 
                      style={{
                        position: 'absolute', right: 0, top: '45px', background: 'white',
                        border: '1px solid #eee', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                        minWidth: '160px', zIndex: 10, overflow: 'hidden'
                      }}
                    >
                      <ul style={{ listStyle: 'none', padding: '8px', margin: 0 }}>
                        <li>
                          <Link to="/profile" onClick={() => setIsProfileOpen(false)} style={dropdownButtonStyle}>
                            Profile
                          </Link>
                        </li>
                        <li>
                          <button onClick={() => { logout(); setIsProfileOpen(false); }} style={dropdownButtonStyle}>
                            Logout
                          </button>
                        </li>
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                // ... (Sign In Link JSX - no changes) ...
                <Link 
                  to="/signin" 
                  style={{ textDecoration: 'none', fontWeight: 600, color: '#333' }}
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

      {/* You can render a SearchModal here */}
      {/* <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} /> */}
    </>
  );
}