import axios from 'axios';
import { useAuthStore } from '../store/authStore';

// Create an Axios instance with base URL from environment
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api/v1',
  withCredentials: true, // Important for cookies/sessions
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor (e.g., to add auth token if needed)
apiClient.interceptors.request.use((config) => {
  // Use Zustand store state directly (not the hook) to avoid React hook rules violation
  const token = useAuthStore.getState().accessToken;
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Variables to track refresh state and prevent multiple simultaneous refreshes
let isRefreshing = false;
let failedQueue: Array<{ resolve: (value?: unknown) => void; reject: (reason?: any) => void }> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

// Response interceptor (e.g., for global error handling)
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Make Fastify/Ajv validation errors user-friendly
    if (error.response?.data?.message && typeof error.response.data.message === 'string') {
      let msg = error.response.data.message;
      if (msg.startsWith('body/')) {
        // "body/password must NOT have fewer than 8 characters" -> "Password must NOT have fewer than 8 characters"
        msg = msg.replace('body/', '');
        msg = msg.charAt(0).toUpperCase() + msg.slice(1);
        error.response.data.message = msg;
      }
    }

    // Handle 401 Unauthorized for token refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      // Don't retry if the original request was exactly to /auth/login or /auth/refresh
      if (originalRequest.url?.includes('/auth/login') || originalRequest.url?.includes('/auth/refresh')) {
        return Promise.reject(error);
      }

      if (isRefreshing) {
        return new Promise(function (resolve, reject) {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers['Authorization'] = 'Bearer ' + token;
            return apiClient(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const response = await axios.post(
          `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api/v1'}/auth/refresh`,
          {},
          { withCredentials: true }
        );

        const newAccessToken = response.data.data.accessToken;
        
        // Update the Zustand store silently
        const authStore = useAuthStore.getState();
        if (authStore.user) {
          authStore.setAuth(authStore.user, newAccessToken);
        }

        processQueue(null, newAccessToken);
        originalRequest.headers['Authorization'] = 'Bearer ' + newAccessToken;
        return apiClient(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        // If refresh fails, they are truly logged out. Clear the store and redirect.
        console.error('Session expired. Redirecting to login...');
        useAuthStore.getState().logout();
        window.location.href = '/login';
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);
