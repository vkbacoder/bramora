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
      className="profile-page-container md:flex-row" 
      style={{ 
        padding: '40px 20px', 
        maxWidth: '1200px', 
        margin: '0 auto', 
        display: 'flex', 
        flexDirection: 'column',
        gap: '30px' 
      }}
    >
      
      <aside 
        className="md:w-[280px]" 
        style={{ 
          width: '100%', 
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
            {/* --- 1. ADD NEW LINKS HERE --- */}
            <li style={{ marginBottom: '10px' }}>
              <Link to="/profile/addresses" style={getLinkStyle('/profile/addresses')}>Address Book</Link>
            </li>
            <li style={{ marginBottom: '10px' }}>
              <Link to="/profile/change-password" style={getLinkStyle('/profile/change-password')}>Change Password</Link>
            </li>
            {/* --- END OF NEW LINKS --- */}
            <li>
              <button onClick={handleLogout} style={buttonStyle}>
                Logout
              </button>
            </li>
          </ul>
        </nav>
      </aside>

      <main style={{ flexGrow: 1, width: '100%' }}>
        <Outlet />
      </main>
    </div>
  );
}