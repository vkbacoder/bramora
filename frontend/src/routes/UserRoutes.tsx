import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';

// 1. Import your new HomePage
import HomePage from '../pages/User/HomePage';

// --- Placeholders for other pages ---
const ProductPagePlaceholder = () => <div>Public Product Page</div>;
const CartPagePlaceholder = () => <div>Protected Cart Page</div>;


export default function UserRoutes() {
  return (
    <Routes>
      {/* === PUBLIC ROUTES === */}
      
      {/* 2. Use your new HomePage as the index route */}
      <Route index element={<HomePage />} /> 
      
      <Route path="product/:id" element={<ProductPagePlaceholder />} />

      {/* === PROTECTED ROUTES === */}
      <Route element={<ProtectedRoute allowedRoles={['admin', 'user']} />}>
        <Route path="cart" element={<CartPagePlaceholder />} />
      </Route>
    </Routes>
  );
}