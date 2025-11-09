import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ScrollToTop } from './components/Common/ScrollToTop';

// --- Layouts ---
import AppLayout from './layout/AdminLayout';
import UserLayout from './layout/UserLayout';

// --- Route Components ---
import AdminRoutes from './routes/AdminRoutes';
import UserRoutes from './routes/UserRoutes';

// --- Standalone Pages (Auth) ---
import SignIn from './pages/AuthPages/SignIn';
import SignUp from './pages/AuthPages/SignUp';
import NotFound from './pages/Admin/OtherPage/NotFound';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* === 1. ADMIN ROUTES === */}
        {/* All routes starting with /admin use AppLayout */}
        <Route path="/admin/*" element={<AppLayout />}>
          <Route path="*" element={<AdminRoutes />} />
        </Route>

        {/* === 2. USER ROUTES === */}
        {/* All other routes use UserLayout */}
        <Route path="/*" element={<UserLayout />}>
          <Route path="*" element={<UserRoutes />} />
        </Route>

        {/* === 3. AUTH ROUTES === */}
        {/* These routes have no layout */}
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />

        {/* === 4. FALLBACK ROUTE === */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}