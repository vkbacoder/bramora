import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';

export default function UserProfilePage() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (!user) {
    return <div>Loading user data...</div>;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getLinkStyle = (path: string): React.CSSProperties => ({
    display: 'block',
    padding: '12px 16px',
    textDecoration: 'none',
    borderRadius: '8px',
    fontWeight: 600,
    background: location.pathname === path ? '#f0fdf4' : 'transparent',
    color: location.pathname === path ? '#059669' : '#333',
  });

  const buttonStyle: React.CSSProperties = {
    ...getLinkStyle(''),
    width: '100%',
    border: 'none',
    textAlign: 'left',
    cursor: 'pointer',
    color: '#333',
  };

  return (
    <div 
      // 1. Add responsive classes here
      className="profile-page-container md:flex-row" 
      style={{ 
        padding: '40px 20px', 
        maxWidth: '1200px', 
        margin: '0 auto', 
        display: 'flex', 
        flexDirection: 'column', // This is your mobile-first style
        // md: { flexDirection: 'row' }, // <-- This line was removed
        gap: '30px' 
      }}
    >
      
      {/* Left Sidebar Menu */}
      <aside 
        // 2. Add responsive width class here
        className="md:w-[280px]" 
        style={{ 
          width: '100%', // This is your mobile-first style
          // md: { width: '280px' }, // <-- This line was removed
          flexShrink: 0, 
          border: '1px solid #eee', 
          borderRadius: '8px', 
          padding: '20px',
          alignSelf: 'flex-start'
        }}
      >
        <h3 style={{ 
          fontSize: '18px', 
          fontWeight: 600, 
          paddingBottom: '12px', 
          borderBottom: '1px solid #eee',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis'
        }}>
          {user.email}
        </h3>
        <nav>
          <ul style={{ listStyle: 'none', padding: 0, margin: '20px 0' }}>
            <li style={{ marginBottom: '10px' }}>
              <Link to="/profile" style={getLinkStyle('/profile')}>Profile Details</Link>
            </li>
            <li style={{ marginBottom: '10px' }}>
              <Link to="/profile/orders" style={getLinkStyle('/profile/orders')}>Order History</Link>
            </li>
            <li>
              <button onClick={handleLogout} style={buttonStyle}>
                Logout
              </button>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Right Content Area */}
      <main style={{ flexGrow: 1, width: '100%' }}>
        <Outlet />
      </main>
    </div>
  );
}