import { Outlet } from "react-router";

// This is a simple placeholder. We will add a User Navbar here later.
export default function UserLayout() {
  return (
    <div className="user-ecommerce-site">
      <header style={{ padding: '20px', background: '#f1f1f1', borderBottom: '1px solid #ccc' }}>
        <p>Public User Navbar (Logo, Search, Cart Icon)</p>
      </header>

      <main style={{ padding: '20px' }}>
        {/* This <Outlet> will render the UserHomePage, ProductPage, etc. */}
        <Outlet />
      </main>

      <footer style={{ padding: '20px', background: '#333', color: 'white' }}>
        <p>Public User Footer</p>
      </footer>
    </div>
  );
}