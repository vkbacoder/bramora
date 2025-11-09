import { Routes, Route } from 'react-router-dom';

// --- Import User Pages Here ---
// We will create these components next.
//
// import HomePage from '../pages/User/HomePage';
// import ProductPage from '../pages/User/ProductPage';
// import CartPage from '../pages/User/CartPage';

// Simple placeholder component
function HomePagePlaceholder() {
  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1>Welcome to the E-Commerce Store!</h1>
      <p>This is the public user homepage. (Placeholder)</p>
    </div>
  );
}

export default function UserRoutes() {
  return (
    <Routes>
      {/* Default route for / */}
      <Route index element={<HomePagePlaceholder />} />

      {/* --- Add your e-commerce routes here --- */}
      {/* Example:
      <Route path="product/:id" element={<ProductPage />} />
      <Route path="cart" element={<CartPage />} />
      */}
    </Routes>
  );
}