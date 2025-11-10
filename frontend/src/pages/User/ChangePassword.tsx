import React, { useState } from 'react';

// Simple Input component (you can replace with your template's Input)
const FormInput = ({ label, id, ...props }: any) => (
  <div style={{ marginBottom: '20px' }}>
    <label htmlFor={id} style={{ display: 'block', fontWeight: 600, marginBottom: '6px' }}>
      {label}
    </label>
    <input
      id={id}
      type="password"
      style={{
        width: '100%',
        padding: '12px 14px',
        border: '1px solid #ccc',
        borderRadius: '8px',
        fontSize: '16px',
        maxWidth: '400px'
      }}
      {...props}
    />
  </div>
);

export default function ChangePassword() {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert("New passwords do not match!");
      return;
    }
    // API call to change password
    console.log("Changing password...", { oldPassword, newPassword });
    alert("Password changed successfully! (simulation)");
  };

  return (
    <div className="change-password">
      <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '20px' }}>
        Change Password
      </h2>
      <form onSubmit={handleSubmit} style={{ background: '#f9f9f9', padding: '24px', borderRadius: '8px' }}>
        <FormInput 
          id="oldPassword" 
          label="Old Password" 
          value={oldPassword}
          onChange={(e: any) => setOldPassword(e.target.value)}
        />
        <FormInput 
          id="newPassword" 
          label="New Password" 
          value={newPassword}
          onChange={(e: any) => setNewPassword(e.target.value)}
        />
        <FormInput 
          id="confirmPassword" 
          label="Confirm New Password" 
          value={confirmPassword}
          onChange={(e: any) => setConfirmPassword(e.target.value)}
        />
        <button 
          type="submit"
          style={{
            padding: '12px 24px',
            background: '#059669',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          Update Password
        </button>
      </form>
    </div>
  );
}