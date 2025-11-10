import { Outlet } from 'react-router-dom';
import UserHeader from '../components/User/UserHeader'; // Import new header
import UserFooter from '../components/User/UserFooter'; // Import new footer

export default function UserLayout() {
  return (
    <div className="user-site-wrapper">
      {/* 1. Add your new User Header */}
      <UserHeader />

      {/* 2. This renders the current page (e.g., HomePage, ProductPage) */}
      <main>
        <Outlet />
      </main>

      {/* 3. Add your new User Footer */}
      <UserFooter />
    </div>
  );
}