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
import CheckoutPage from '../pages/User/CheckoutPage';
import OrderSuccessPage from '../pages/User/OrderSuccessPage';
import SearchPage from '../pages/User/SearchPage';
import AddressBook from '../pages/User/AddressBook';
import ChangePassword from '../pages/User/ChangePassword';

// 1. Import the new WishlistPage
import WishlistPage from '../pages/User/WishlistPage';

export default function UserRoutes() {
  return (
    <Routes>
      {/* === PUBLIC ROUTES === */}
      <Route index element={<HomePage />} />
      <Route path="shop" element={<ProductListPage />} />
      <Route path="about" element={<AboutPage />} />
      <Route path="search" element={<SearchPage />} />
      <Route path="product/:id" element={<ProductDetailPage />} />

      {/* === PROTECTED ROUTES === */}
      <Route element={<ProtectedRoute allowedRoles={['admin', 'user']} />}>
        <Route path="cart" element={<CartPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="order-success" element={<OrderSuccessPage />} />
        
        {/* 2. Add the new wishlist route */}
        <Route path="wishlist" element={<WishlistPage />} />

        <Route path="profile" element={<UserProfilePage />}>
          <Route index element={<ProfileDetails />} /> 
          <Route path="orders" element={<OrderHistory />} />
          <Route path="addresses" element={<AddressBook />} />
          <Route path="change-password" element={<ChangePassword />} />
        </Route>
        
      </Route>
    </Routes>
  );
}