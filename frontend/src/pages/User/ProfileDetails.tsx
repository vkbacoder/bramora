import { useAuth } from '../../context/AuthContext';

export default function ProfileDetails() {
  const { user } = useAuth();

  if (!user) {
    return <div className="dark:text-white">Loading...</div>;
  }

  return (
    <div className="profile-details">
      <h2 className="mb-5 text-2xl font-bold text-gray-900 dark:text-white">
        Profile Details
      </h2>
      <div className="space-y-3 rounded-lg bg-gray-50 p-5 shadow-sm dark:bg-gray-800">
        <p className="text-lg text-gray-800 dark:text-white">
          <strong className="font-medium text-gray-600 dark:text-gray-400">Email:</strong> {user.email}
        </p>
        <p className="text-lg text-gray-800 dark:text-white">
          <strong className="font-medium text-gray-600 dark:text-gray-400">User ID:</strong> {user.id}
        </p>
        <p className="text-lg text-gray-800 dark:text-white">
          <strong className="font-medium text-gray-600 dark:text-gray-400">Role:</strong> {user.is_admin ? 'Admin' : 'Customer'}
        </p>
      </div>
      {/* You can add "Change Password" or "Edit Details" forms here later */}
    </div>
  );
}