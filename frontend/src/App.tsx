// 1. REMOVE Router. It's in main.tsx now
import { Routes, Route } from 'react-router-dom';
import { ScrollToTop } from './components/Common/ScrollToTop';

// --- Layouts ---
import AppLayout from './layout/AdminLayout'; // Renamed for clarity
import UserLayout from './layout/UserLayout';

// --- Route Components ---
import AdminRoutes from './routes/AdminRoutes';
import UserRoutes from './routes/UserRoutes';
import ProtectedRoute from './routes/ProtectedRoute'; // 2. IMPORT the gatekeeper

// --- Standalone Pages (Auth) ---
import SignIn from './pages/AuthPages/SignIn';
import SignUp from './pages/AuthPages/SignUp';
import NotFound from './pages/Admin/OtherPage/NotFound';

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* === 1. ADMIN ROUTES (Protected) === */}
        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          {/* This <Route> is the gatekeeper. 
              Only admins can access its children. */}
          <Route path="/admin/*" element={<AppLayout />}>
            <Route path="*" element={<AdminRoutes />} />
          </Route>
        </Route>

        {/* === 2. USER ROUTES (Public) === */}
        {/* UserLayout itself is public, so no guard here */}
        <Route path="/*" element={<UserLayout />}>
          <Route path="*" element={<UserRoutes />} />
        </Route>

        {/* === 3. AUTH ROUTES === */}
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />

        {/* === 4. FALLBACK ROUTE === */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}