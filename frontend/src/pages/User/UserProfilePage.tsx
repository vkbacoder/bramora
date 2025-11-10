import { useAuth } from '../../context/AuthContext';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';

export default function UserProfilePage() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (!user) {
    return <div className="p-10 text-center dark:text-white">Loading user data...</div>;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // --- Tailwind Class Definitions ---

  // Base classes for all nav links/buttons
  const baseLinkClasses = "block w-full rounded-lg px-4 py-3 font-semibold no-underline transition-colors";

  // Classes for the ACTIVE link
  const activeLinkClasses = "bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400";

  // Classes for INACTIVE links/buttons
  const inactiveLinkClasses = "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700";

  // Helper function to get the correct classes
  const getLinkClasses = (path: string) => {
    // Check if the current path is exactly this link's path
    const isActive = location.pathname === path;
    return `${baseLinkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`;
  };

  // Classes for the logout button
  const buttonClasses = `${baseLinkClasses} ${inactiveLinkClasses} text-left`;

  // --- End of Class Definitions ---

  return (
    <div 
      className="profile-page-container mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 md:flex-row"
    >
      
      {/* Left Sidebar Menu */}
      <aside 
        className="w-full flex-shrink-0 self-start rounded-lg border border-gray-200 p-5
                   dark:border-gray-700 dark:bg-gray-800 md:w-[280px]"
      >
        <h3 
          className="truncate border-b border-gray-200 pb-3 text-lg font-semibold
                     text-gray-900 dark:border-gray-700 dark:text-white"
        >
          {user.email}
        </h3>
        <nav>
          <ul className="my-5 list-none p-0">
            <li className="mb-2">
              <Link to="/profile" className={getLinkClasses('/profile')}>
                Profile Details
              </Link>
            </li>
            <li className="mb-2">
              <Link to="/profile/orders" className={getLinkClasses('/profile/orders')}>
                Order History
              </Link>
            </li>
            <li className="mb-2">
              <Link to="/profile/addresses" className={getLinkClasses('/profile/addresses')}>
                Address Book
              </Link>
            </li>
            <li className="mb-2">
              <Link to="/profile/change-password" className={getLinkClasses('/profile/change-password')}>
                Change Password
              </Link>
            </li>
            <li>
              <button onClick={handleLogout} className={buttonClasses}>
                Logout
              </button>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Right Content Area */}
      <main className="w-full flex-grow">
        <Outlet />
      </main>
    </div>
  );
}