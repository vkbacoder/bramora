import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext'; // 1. Import useCart
import { Icon } from '@iconify/react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void; // Function to close the menu
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const { user, logout } = useAuth();
  const { cartCount } = useCart(); // 2. Get cart count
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

  // Styles
  const menuStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '280px',
    height: '100%',
    background: 'white',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    zIndex: 1001,
    transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
    transition: 'transform 0.3s ease-out',
    padding: '20px',
    display: 'flex', // 3. Added flex column layout
    flexDirection: 'column',
  };

  const backdropStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'rgba(0, 0, 0, 0.5)',
    zIndex: 1000,
    opacity: isOpen ? 1 : 0,
    visibility: isOpen ? 'visible' : 'hidden',
    transition: 'opacity 0.3s ease-out',
  };

  const linkStyle: React.CSSProperties = {
    display: 'flex', // Use flex to align items
    justifyContent: 'space-between', // Aligns count to the right
    alignItems: 'center',
    padding: '12px 0',
    fontSize: '18px',
    fontWeight: 500,
    color: '#333',
    textDecoration: 'none',
    borderBottom: '1px solid #f0f0f0',
    width: '100%',
    background: 'none',
    border: 'none',
    textAlign: 'left',
    cursor: 'pointer',
  };

  return (
    <>
      {/* Backdrop */}
      <div style={backdropStyle} onClick={onClose} />
      
      {/* Menu Drawer */}
      <div style={menuStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontWeight: 700, fontSize: '22px' }}>Brahmos</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <Icon icon="mdi:close" fontSize={28} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav style={{ flexGrow: 1 }}> {/* 4. Allow nav to grow */}
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li>
              <button onClick={() => handleLinkClick('/')} style={linkStyle}>
                <span>Home</span>
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick('/shop')} style={linkStyle}>
                <span>Shop</span>
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick('/about')} style={linkStyle}>
                <span>About</span>
              </button>
            </li>
            {/* 5. ADDED Cart and Wishlist */}
            <li>
              <button onClick={() => handleLinkClick('/cart')} style={linkStyle}>
                <span>Cart</span>
                <span style={{ fontWeight: 600, color: '#059669' }}>({cartCount})</span>
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick('/wishlist')} style={linkStyle}>
                <span>Wishlist</span>
                {/* We can add a dynamic count here later */}
                <span style={{ fontWeight: 600, color: '#555' }}>(0)</span>
              </button>
            </li>
          </ul>
        </nav>

        {/* Auth Links (pushed to bottom) */}
        <div style={{ marginTop: '30px' }}>
          {user ? (
            <>
              <button onClick={() => handleLinkClick('/profile')} style={linkStyle}>
                <span>Profile</span>
              </button>
              <button onClick={handleLogout} style={linkStyle}>
                <span>Logout</span>
              </button>
            </>
          ) : (
            <button onClick={() => handleLinkClick('/signin')} style={linkStyle}>
              <span>Sign In / Register</span>
            </button>
          )}
        </div>
      </div>
    </>
  );
}