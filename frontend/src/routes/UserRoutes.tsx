import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import HomePage from '../pages/User/HomePage';
import ProductListPage from '../pages/User/ShopPage';
import AboutPage from '../pages/User/AboutPage';
import UserProfilePage from '../pages/User/UserProfilePage';
import ProfileDetails from '../pages/User/ProfileDetails';
import OrderHistory from '../pages/User/OrderHistory';
import CartPage from '../pages/User/CartPage';
import ProductDetailPage from '../pages/User/ProductDetailPage';

// 1. Import the new CheckoutPage
import CheckoutPage from '../pages/User/CheckoutPage';

// --- Placeholders ---
const SearchPagePlaceholder = () => <div>Search Results Page</div>;
// We need this for the next step
const OrderSuccessPagePlaceholder = () => <div>Order Successful!</div>; 

export default function UserRoutes() {
  return (
    <Routes>
      {/* === PUBLIC ROUTES === */}
      <Route index element={<HomePage />} />
      <Route path="shop" element={<ProductListPage />} />
      <Route path="about" element={<AboutPage />} />
      <Route path="search" element={<SearchPagePlaceholder />} />
      <Route path="product/:id" element={<ProductDetailPage />} />

      {/* === PROTECTED ROUTES === */}
      <Route element={<ProtectedRoute allowedRoles={['admin', 'user']} />}>
        <Route path="cart" element={<CartPage />} />
        
        {/* 2. Add the checkout route */}
        <Route path="checkout" element={<CheckoutPage />} />
        
        {/* 3. Add the order success route */}
        <Route path="order-success" element={<OrderSuccessPagePlaceholder />} />

        <Route path="profile" element={<UserProfilePage />}>
          <Route index element={<ProfileDetails />} /> 
          <Route path="orders" element={<OrderHistory />} />
        </Route>
        
      </Route>
    </Routes>
  );
}