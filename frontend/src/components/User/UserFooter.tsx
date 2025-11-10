import { Link } from 'react-router-dom';

export default function UserFooter() {
  return (
    <footer className="user-footer" style={{ padding: '40px 20px', background: '#222', color: 'white' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between' }}>
        
        <div>
          <h1 style={{ fontWeight: 800, fontSize: '24px' }}>Freshmet</h1>
          <p>The best products for your family.</p>
          {/* Add social icons */}
        </div>
        
        <div>
          <h4>Quick Links</h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/blog">Blog</Link></li>
          </ul>
        </div>
        
        <div>
          <h4>Shop</h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li><Link to="/profile">My Account</Link></li>
            <li><Link to="/cart">Cart</Link></li>
            <li><Link to="/wishlist">Wishlist</Link></li>
          </ul>
        </div>

        <div>
          <h4>Contact Us</h4>
          <p>123 Main St, Anytown, USA</p>
          <p>+1 234-567-890</p>
        </div>

      </div>
    </footer>
  );
}