import { useAuth } from '../../context/AuthContext';

export default function ProfileDetails() {
  const { user } = useAuth();

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="profile-details">
      <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '20px' }}>
        Profile Details
      </h2>
      <div style={{ background: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
        <p style={{ fontSize: '18px' }}>
          <strong>Email:</strong> {user.email}
        </p>
        <p style={{ fontSize: '18px', marginTop: '10px' }}>
          <strong>User ID:</strong> {user.id}
        </p>
        <p style={{ fontSize: '18px', marginTop: '10px' }}>
          <strong>Role:</strong> {user.is_admin ? 'Admin' : 'Customer'}
        </p>
      </div>
      {/* You can add "Change Password" or "Edit Details" forms here later */}
    </div>
  );
}