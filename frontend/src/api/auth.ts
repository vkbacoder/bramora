import apiClient from './apiClient';

// --- Types ---
// Based on your FastAPI backend's schemas/token.py (Token)
export interface AuthToken {
  access_token: string;
  token_type: string;
}

// Based on your FastAPI backend's schemas/user.py (UserOut)
export interface User {
  id: number;
  email: string;
  is_admin: boolean;
}

// Based on your FastAPI backend's schemas/user.py (UserCreate)
export interface UserCreate {
  email: string;
  password: string;
}

/**
 * Registers a new user.
 */
export const registerUser = (userData: UserCreate) => {
  // Corresponds to POST /api/v1/users/register
  // The backend returns the newly created user (UserOut schema)
  return apiClient.post<User>('/users/register', userData);
};

/**
 * Logs in a user and returns a token.
 * Note: FastAPI's OAuth2 form expects 'username' and 'password'
 * in a 'application/x-www-form-urlencoded' format.
 */
export const loginUser = (loginData: URLSearchParams) => {
  // Corresponds to POST /api/v1/users/login
  // Returns the token (Token schema)
  return apiClient.post<AuthToken>('/users/login', loginData, {
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
  });
};

/**
 * Fetches the current user's profile.
 * Requires a 'GET /api/v1/users/me' endpoint on your backend.
 */
export const getMyProfile = () => {
  // Corresponds to GET /api/v1/users/me
  // Returns the user's data (UserOut schema)
  return apiClient.get<User>('/users/me');
};