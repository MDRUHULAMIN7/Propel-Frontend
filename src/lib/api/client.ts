import axios, { AxiosError, AxiosHeaders, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { toast } from 'sonner';
import { clearAuthMarkerCookie } from '@/lib/utils/auth-cookie';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // httpOnly cookie automatically পাঠাবে
  headers: { 'Content-Type': 'application/json' },
});

// ── Response interceptor ──────────────────────────────────────
let isRefreshing = false;
type FailedRequest = {
  resolve: (value: unknown) => void;
  reject: (reason?: unknown) => void;
};
let failedQueue: FailedRequest[] = [];

const processQueue = (error: AxiosError | null): void => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) reject(error);
    else resolve(null);
  });
  failedQueue = [];
};

const AUTH_REFRESH_SKIP_PATHS = [
  '/auth/login',
  '/auth/register',
  '/auth/demo-login',
  '/auth/refresh-token',
];

apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    // 401 → refresh token try করো, but never recurse on public auth endpoints
    const requestUrl = originalRequest.url ?? '';
    const shouldSkipRefresh = AUTH_REFRESH_SKIP_PATHS.some((path) =>
      requestUrl.includes(path),
    );

    if (error.response?.status === 401 && !originalRequest._retry && !shouldSkipRefresh) {
      if (isRefreshing) {
        // Queue করো — refresh হচ্ছে
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(() => apiClient(originalRequest));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        await apiClient.post('/auth/refresh-token');
        processQueue(null);
        return apiClient(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError as AxiosError);
        // Refresh fail → login-এ redirect
        if (typeof window !== 'undefined') {
          clearAuthMarkerCookie();
          window.location.href = '/login';
        }
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    // Error message extract করো
    const message =
      (error.response?.data as { message?: string })?.message ||
      error.message ||
      'কিছু একটা ভুল হয়েছে';

    // 500 errors toast দেখাও
    if (error.response?.status && error.response.status >= 500) {
      toast.error('Server error', { description: message });
    }

    return Promise.reject(error);
  },
);

apiClient.interceptors.request.use(async (config) => {
  if (typeof window === 'undefined') {
    const { cookies } = await import('next/headers');
    const cookieStore = await cookies();
    const cookieHeader = cookieStore
      .getAll()
      .map((cookie) => `${cookie.name}=${cookie.value}`)
      .join('; ');

    if (cookieHeader) {
      const headers = AxiosHeaders.from(config.headers);
      headers.set('Cookie', cookieHeader);
      config.headers = headers;
    }
  }

  return config;
});

// Helper: error message extract করো
export const getApiErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    return (
      (error.response?.data as { message?: string })?.message ||
      error.message
    );
  }
  if (error instanceof Error) return error.message;
  return 'Unknown error occurred';
};
