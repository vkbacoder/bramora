import { Link } from 'react-router-dom';
// Import your icons
// import { CartIcon, WishlistIcon, SearchIcon } from '../../icons';

export default function UserHeader() {
  // Logic for cart item count, etc. will go here

  return (
    <header className="user-header" style={{ padding: '20px', borderBottom: '1px solid #eee' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        
        {/* Logo */}
        <Link to="/">
          {/* You can use an <img> tag or the Logo component if it's generic */}
          <h1 style={{ fontWeight: 800, fontSize: '24px' }}>Freshmet</h1>
        </Link>

        {/* Navigation */}
        <nav>
          <ul style={{ display: 'flex', gap: '16px', listStyle: 'none' }}>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/shop">Shop</Link></li>
            <li><Link to="/about">About</Link></li>
            {/* Add other links from the template */}
          </ul>
        </nav>

        {/* Icons */}
        <div className="header-icons" style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          {/* <SearchIcon /> */}
          {/* <WishlistIcon /> */}
          <Link to="/cart">
            {/* <CartIcon /> */}
            <span>Cart (0)</span>
          </Link>
          <Link to="/signin">Sign In</Link>
        </div>
      </div>
    </header>
  );
}