import { Navigate } from "react-router-dom";
import PageMeta from "../../components/Admin/Common/PageMeta";
import AuthLayout from "../../layout/AuthPageLayout";
import SignInForm from "../../components/Auth/SignInForm";
import { useAuth } from "../../context/AuthContext"; // 1. Import useAuth

export default function SignIn() {
  // 2. Get user state and loading status
  const { user, loading } = useAuth();

  if (loading) {
    // 3. Wait until auth status is checked
    return <div>Loading...</div>; // Or a full-page spinner
  }

  if (user) {
    // 4. User is already logged in, so redirect them.
    // Redirect to admin dashboard or user homepage
    return <Navigate to={user.is_admin ? "/admin" : "/"} replace />;
  }

  // 5. User is not logged in, show the sign-in page
  return (
    <>
      <PageMeta
        title="React.js SignIn Dashboard | TailAdmin - Next.js Admin Dashboard Template"
        description="This is React.js SignIn Tables Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <AuthLayout>
        <SignInForm />
      </AuthLayout>
    </>
  );
}