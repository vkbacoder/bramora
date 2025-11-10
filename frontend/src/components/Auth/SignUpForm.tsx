import { useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
// --- MODIFIED IMPORTS ---
import { registerUser, UserCreate } from "../../api/auth"; // Use our API service
import { FailedLogin } from "./AuthDialog/FailedLogin"; // Use aliased path
import { UserRegistered } from "./AuthDialog/UserRegistered"; // Use aliased path
// --- END MODIFIED IMPORTS ---
import { EyeCloseIcon, EyeIcon } from "../../icons"; // Removed unused ChevronLeftIcon
import Label from "../Admin/form/Label";
import Input from "../Admin/form/input/InputField";
import Button from "../Admin/ui/button/Button";

// This interface can be moved to a shared `types` folder
interface ValidationErrors {
  [key: string]: string;
}

// Updated interface for sign-up
interface SignUpFormData {
  username: string; // This will be the user's email
  password: string;
  confirmPassword: string;
}

// This ErrorHandler is reused, but with updated validateForm logic
class ErrorHandler {
  static logError(error: any, context: string) {
    console.error(`[${context}] Error:`, {
      message: error.message,
      stack: error.stack,
      response: error.response?.data,
      status: error.response?.status,
      timestamp: new Date().toISOString(),
    });
  }

  static handleApiError(error: any): {
    message: string;
    fieldErrors?: ValidationErrors;
  } {
    if (!error.response) {
      return {
        message: "Network error. Please check your connection and try again.",
      };
    }

    const status = error.response.status;
    const errorData = error.response.data;

    if (errorData && typeof errorData === "object" && "detail" in errorData) {
      const detail = errorData.detail;
      if (typeof detail === "string") {
        if (status === 400) { // 400 is common for "Email already exists"
           return { message: detail };
        }
        return { message: detail || "An error occurred. Please try again." };
      } 
      else if (typeof detail === "object" && detail !== null) {
        const { message, field_errors } = detail;
        if (field_errors) {
          return {
            message: message || "Please check your input and try again.",
            fieldErrors: field_errors,
          };
        }
        return { message: message || "An error occurred. Please try again." };
      }
    }

    switch (status) {
      case 400:
        return { message: "Invalid request. Please check your input." };
      case 422:
        return { message: "Validation error. Please check your input." };
      case 500:
      default:
        return { message: "An unexpected error occurred. Please try again." };
    }
  }

  // --- UPDATED VALIDATION LOGIC ---
  static validateForm(formData: SignUpFormData): ValidationErrors {
    const errors: ValidationErrors = {};
    if (!formData.username.trim()) {
      errors.username = "Email is required";
    }
    // Basic email regex (optional, as type="email" helps)
    else if (!/\S+@\S+\.\S+/.test(formData.username)) {
       errors.username = "Email address is invalid";
    }
    if (!formData.password) {
      errors.password = "Password is required";
    } else if (formData.password.length < 8) {
      errors.password = "Password must be at least 8 characters";
    }
    if (!formData.confirmPassword) {
      errors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = "Passwords do not match";
    }
    return errors;
  }
}

export default function SignUpForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});
  const [formData, setFormData] = useState<SignUpFormData>({
    username: "",
    password: "",
    confirmPassword: "",
  });

  type FormStatus = "idle" | "success" | "error";
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();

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

    // --- Data format for registerUser is JSON ---
    const userData: UserCreate = {
      email: formData.username,
      password: formData.password,
    };

    try {
      // --- Call the registerUser API function ---
      await registerUser(userData);

      setFormStatus("success");

      // Redirect to Sign In page after 2 seconds
      setTimeout(() => {
        navigate("/signin");
      }, 2000); 

    } catch (error: any) {
      ErrorHandler.logError(error, "SignUp");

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

  const getInputClassName = (fieldName: keyof SignUpFormData) => {
    return validationErrors[fieldName]
      ? "border-red-500 focus:border-red-500 focus:ring-red-500"
      : "";
  };

  const renderFieldError = (fieldName: keyof SignUpFormData) => {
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
            {formStatus === 'success' && <UserRegistered />}
            {formStatus === 'error' && <FailedLogin message={errorMessage} />}
          </div>

          <div className="mb-5 sm:mb-8">
            <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
              Sign Up
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Create your account to get started.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="space-y-6">
              {/* Username (Email) Input */}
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

              {/* Confirm Password Input */}
              <div>
                <Label htmlFor="confirmPassword">
                  Confirm Password <span className="text-error-500">*</span>
                </Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={getInputClassName("confirmPassword")}
                    disabled={loading}
                    aria-invalid={!!validationErrors.confirmPassword}
                    aria-describedby={
                      validationErrors.confirmPassword ? "confirmPassword-error" : undefined
                    }
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2 disabled:cursor-not-allowed"
                    disabled={loading}
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeIcon className="fill-gray-500 dark:fill-gray-400 size-5" />
                    ) : (
                      <EyeCloseIcon className="fill-gray-500 dark:fill-gray-400 size-5" />
                    )}
                  </button>
                </div>
                <div id="confirmPassword-error">{renderFieldError("confirmPassword")}</div>
              </div>

              {/* Submit Button */}
              <div>
                <Button
                  className="w-full"
                  size="sm"
                  // type="submit" // Removed as per error
                  disabled={loading || Object.keys(validationErrors).length > 0}
                >
                  {loading ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Creating account...
                    </div>
                  ) : (
                    "Sign Up"
                  )}
                </Button>
              </div>
            </div>
          </form>

          <div className="mt-5">
            <p className="text-sm font-normal text-center text-gray-700 dark:text-gray-400 sm:text-start">
              Already have an account?{" "}
              <Link
                to="/signin" // This links to your standalone SignIn page
                className="text-brand-500 hover:text-brand-600 dark:text-brand-400"
                tabIndex={loading ? -1 : 0}
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}