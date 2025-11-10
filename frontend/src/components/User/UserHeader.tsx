import { Link } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react'; // 1. Import hooks
import { useAuth } from '../../context/AuthContext';
// 2. Import Icon component
import { Icon } from '@iconify/react'; 

export default function UserHeader() {
  const { user, logout } = useAuth();
  
  // 3. Add state to manage the profile dropdown
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null); // Ref for click-outside-to-close

  // 4. Add effect to close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    }
    // Add event listener
    document.addEventListener("mousedown", handleClickOutside);
    // Cleanup
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownRef]);

  // Reusable style for dropdown items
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
    <header className="user-header" style={{ padding: '20px', borderBottom: '1px solid #eee' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        
        {/* Logo */}
        <Link to="/">
          <h1 style={{ fontWeight: 800, fontSize: '24px' }}>Brahmos</h1>
        </Link>

        {/* Navigation */}
        <nav>
          <ul style={{ display: 'flex', gap: '16px', listStyle: 'none' }}>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/shop">Shop</Link></li>
            <li><Link to="/about">About</Link></li>
          </ul>
        </nav>

        {/* Icons */}
        <div className="header-icons" style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          
          {/* 5. Cart Icon with Badge */}
          <Link to="/cart" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'inherit', gap: '4px' }}>
            <Icon icon="mdi:cart" fontSize={24} />
            <span style={{ fontWeight: 600 }}>(0)</span>
          </Link>
          
          {/* 6. Conditional Profile Icon / Sign In Link */}
          {user ? (
            // If logged in, show profile dropdown
            <div className="profile-dropdown" style={{ position: 'relative' }} ref={dropdownRef}>
              <button 
                onClick={() => setIsProfileOpen(!isProfileOpen)} 
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}
              >
                <Icon icon="mdi:account-circle" fontSize={28} />
              </button>

              {/* Dropdown Menu */}
              {isProfileOpen && (
                <div 
                  className="dropdown-menu" 
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: '45px', // Position below the icon
                    background: 'white',
                    border: '1px solid #eee',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    minWidth: '160px',
                    zIndex: 10,
                    overflow: 'hidden'
                  }}
                >
                  <ul style={{ listStyle: 'none', padding: '8px', margin: 0 }}>
                    <li>
                      <Link 
                        to="/profile" 
                        onClick={() => setIsProfileOpen(false)}
                        style={dropdownButtonStyle}
                      >
                        Profile
                      </Link>
                    </li>
                    <li>
                      <button 
                        onClick={() => {
                          logout();
                          setIsProfileOpen(false);
                        }} 
                        style={dropdownButtonStyle}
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
              style={{ textDecoration: 'none', fontWeight: 600, color: '#333' }}
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}