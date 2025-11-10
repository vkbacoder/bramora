import axios from 'axios';

// Get the token from wherever you store it (localStorage, context, etc.)
// We'll set this up to work automatically.
const getAuthToken = () => {
  return localStorage.getItem('authToken');
};

// 1. Create the central axios instance
const apiClient = axios.create({
  // Your FastAPI backend's URL
  baseURL: 'http://127.0.0.1:8000/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// 2. Use an "interceptor" to automatically add the auth token to every request
apiClient.interceptors.request.use(
  (config) => {
    const token = getAuthToken();
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient;