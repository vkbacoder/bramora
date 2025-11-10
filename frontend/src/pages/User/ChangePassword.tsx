import { useState } from 'react';

// Simple Input component using Tailwind
const FormInput = ({ label, id, ...props }: any) => (
  <div className="mb-5">
    <label htmlFor={id} className="mb-1.5 block font-medium text-gray-700 dark:text-gray-300">
      {label}
    </label>
    <input
      id={id}
      type="password"
      className="w-full max-w-md rounded-lg border border-gray-300 bg-white p-3 text-gray-900 shadow-sm
                 focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500
                 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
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
      <h2 className="mb-5 text-2xl font-bold text-gray-900 dark:text-white">
        Change Password
      </h2>
      <form 
        onSubmit={handleSubmit} 
        className="rounded-lg bg-gray-50 p-6 shadow-sm dark:bg-gray-800"
      >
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
          className="cursor-pointer rounded-lg bg-green-600 px-6 py-3 text-base
                     font-semibold text-white transition-colors hover:bg-green-700"
        >
          Update Password
        </button>
      </form>
    </div>
  );
}