import { useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
// --- MODIFIED IMPORTS ---
import { loginUser, getMyProfile, User } from "../../api/auth";
import { FailedLogin } from "./AuthDialog/FailedLogin";
import { SuccessfullLogin } from "./AuthDialog/SuccessfulLogin";

// 1. IMPORT useAuth
import { useAuth } from "../../context/AuthContext";

import { EyeCloseIcon, EyeIcon } from "../../icons";
import Label from "../Admin/form/Label"; 
import Input from "../Admin/form/input/InputField";
import Checkbox from "../Admin/form/input/Checkbox";
import Button from "../Admin/ui/button/Button";

// ... (Interfaces and ErrorHandler class are unchanged) ...
interface ValidationErrors {
  [key: string]: string;
}
interface SignInFormData {
  username: string;
  password: string;
}
class ErrorHandler {
  static logError(error: any, context: string) { console.error(`[${context}] Error:`, { message: error.message, stack: error.stack, response: error.response?.data, status: error.response?.status, timestamp: new Date().toISOString(), }); }
  static handleApiError(error: any): { message: string; fieldErrors?: ValidationErrors; } { if (!error.response) { return { message: "Network error. Please check your connection and try again.", }; } const status = error.response.status; const errorData = error.response.data; if (errorData && typeof errorData === "object" && "detail" in errorData) { const detail = errorData.detail; if (typeof detail === "string") { if (status === 401) { return { message: detail || "Authentication failed. Please check your credentials.", }; } return { message: detail || "An error occurred. Please try again." }; } else if (typeof detail === "object" && detail !== null) { const { message, field_errors } = detail; if (field_errors) { return { message: message || "Please check your input and try again.", fieldErrors: field_errors, }; } return { message: message || "An error occurred. Please try again." }; } } switch (status) { case 400: return { message: "Invalid request. Please check your input." }; case 401: return { message: "Incorrect username or password." }; case 403: return { message: "You are not authorized to perform this action." }; case 422: return { message: "Please check your input and try again." }; case 429: return { message: "Too many requests. Please wait a moment and try again." }; case 500: default: return { message: "An unexpected error occurred. Please try again." }; } }
  static validateForm(formData: SignInFormData): ValidationErrors { const errors: ValidationErrors = {}; if (!formData.username.trim()) { errors.username = "Username (Email) is required"; } if (!formData.password) { errors.password = "Password is required"; } return errors; }
}
// ... (End of unchanged classes) ...


export default function SignInForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});
  const [formData, setFormData] = useState<SignInFormData>({
    username: "",
    password: "",
  });

  type FormStatus = "idle" | "success" | "error";
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();
  // 2. GET the login function from context
  const { login } = useAuth();

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormStatus("idle");
      const { name, value } = e.target;
      if (validationErrors[name]) {
        setValidationErrors((prev) => {
          const updated = { ...prev };
          delete updated[name];
          return updated;
        });
      }
      setFormData((prev) => ({ ...prev, [name]: value }));
    },
    [validationErrors]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("idle");
    setErrorMessage("");

    const clientErrors = ErrorHandler.validateForm(formData);
    if (Object.keys(clientErrors).length > 0) {
      setValidationErrors(clientErrors);
      setErrorMessage("Please fix the validation errors.");
      setFormStatus("error"); 
      return;
    }

    setLoading(true);
    setValidationErrors({});

    const formDetails = new URLSearchParams();
    formDetails.append("username", formData.username);
    formDetails.append("password", formData.password);

    try {
      const loginResponse = await loginUser(formDetails);
      const { access_token } = loginResponse.data;
      
      // Set token so getMyProfile() call is authenticated
      localStorage.setItem("authToken", access_token); 

      const profileResponse = await getMyProfile();
      const user: User = profileResponse.data;

      setFormStatus("success");
      
      // 3. CALL context login function
      // This sets the global state AND localStorage
      login(user, access_token);

      // Keep navigation here so user sees the "Success" message
      setTimeout(() => {
        if (user.is_admin) {
          navigate("/admin"); 
        } else {
          navigate("/"); 
        }
      }, 1000); 

    } catch (error: any) {
      ErrorHandler.logError(error, "SignIn");
      
      // Clear any failed/partial login data
      localStorage.removeItem("authToken");
      localStorage.removeItem("user");

      const { message, fieldErrors } = ErrorHandler.handleApiError(error);

      if (fieldErrors) {
        setValidationErrors((prev) => ({ ...prev, ...fieldErrors }));
      }
      
      setErrorMessage(message); 
      setFormStatus("error");
      
    } finally {
      setLoading(false);
    }
  };

  const getInputClassName = (fieldName: keyof SignInFormData) => {
    return validationErrors[fieldName]
      ? "border-red-500 focus:border-red-500 focus:ring-red-500"
      : "";
  };

  const renderFieldError = (fieldName: keyof SignInFormData) => {
    if (validationErrors[fieldName]) {
      return (
        <p className="mt-1 text-sm text-red-600 dark:text-red-400">
          {validationErrors[fieldName]}
        </p>
      );
    }
    return null;
  };

  return (
    <div className="flex flex-col flex-1">
      <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
        <div>
          
          <div className="h-20"> 
            {formStatus === 'success' && <SuccessfullLogin />}
            {formStatus === 'error' && <FailedLogin message={errorMessage} />}
          </div>

          <div className="mb-5 sm:mb-8">
            <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
              Sign In
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Enter your email and password to sign in!
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="space-y-6">
              {/* Username Input */}
              <div>
                <Label htmlFor="username">
                  Email <span className="text-error-500">*</span>
                </Label>
                <Input
                  id="username"
                  name="username"
                  type="email" 
                  placeholder="Enter your email"
                  value={formData.username}
                  onChange={handleChange}
                  className={getInputClassName("username")}
                  disabled={loading}
                  aria-invalid={!!validationErrors.username}
                  aria-describedby={
                    validationErrors.username ? "username-error" : undefined
                  }
                />
                <div id="username-error">{renderFieldError("username")}</div>
              </div>

              {/* Password Input */}
              <div>
                <Label htmlFor="password">
                  Password <span className="text-error-500">*</span>
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    className={getInputClassName("password")}
                    disabled={loading}
                    aria-invalid={!!validationErrors.password}
                    aria-describedby={
                      validationErrors.password ? "password-error" : undefined
                    }
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2 disabled:cursor-not-allowed"
                    disabled={loading}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeIcon className="fill-gray-500 dark:fill-gray-400 size-5" />
                    ) : (
                      <EyeCloseIcon className="fill-gray-500 dark:fill-gray-400 size-5" />
                    )}
                  </button>
                </div>
                <div id="password-error">{renderFieldError("password")}</div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Checkbox
                    checked={isChecked}
                    onChange={setIsChecked}
                    disabled={loading}
                  />
                  <span className="block font-normal text-gray-700 text-theme-sm dark:text-gray-400">
                    Keep me logged in
                  </span>
                </div>
                <Link
                  to="/reset-password" 
                  className="text-sm text-brand-500 hover:text-brand-600 dark:text-brand-400"
                  tabIndex={loading ? -1 : 0}
                >
                  Forgot password?
                </Link>
              </div>

              {/* Submit Button */}
              <div>
                <Button
                  className="w-full"
                  size="sm"
                  disabled={loading || Object.keys(validationErrors).length > 0}
                >
                  {loading ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Signing in...
                    </div>
                  ) : (
                    "Sign in"
                  )}
                </Button>
              </div>
            </div>
          </form>

          <div className="mt-5">
            <p className="text-sm font-normal text-center text-gray-700 dark:text-gray-400 sm:text-start">
              Don&apos;t have an account?{" "}
              <Link
                to="/signup" 
                className="text-brand-500 hover:text-brand-600 dark:text-brand-400"
                tabIndex={loading ? -1 : 0}
              >
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}