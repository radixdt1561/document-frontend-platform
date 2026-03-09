import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { assertApiUrl } from '@/utils/validateUrl';
import { getCsrfToken } from './csrf';

const BASE_URL = assertApiUrl(process.env.NEXT_PUBLIC_API_URL);

export const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // sends httpOnly cookies (accessToken, refreshToken)
  timeout: 15_000,
});

let isRefreshing = false;
let queue: Array<(token?: string) => void> = [];

const processQueue = (error: AxiosError | null) => {
  queue.forEach((cb) => cb());
  queue = [];
};

// Attach cached CSRF token to mutating requests
api.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  const mutating = ['post', 'put', 'patch', 'delete'];
  if (config.method && mutating.includes(config.method)) {
    try {
      const service = config.url?.startsWith('/documents') ? 'documents' : 'auth';
      config.headers['x-csrf-token'] = await getCsrfToken(service);
    } catch {
      // non-blocking — server will reject if required
    }
  }
  return config;
});

// Auto-refresh on 401
api.interceptors.response.use(
  (res) => res,
  async (error: AxiosError) => {
    const original = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    if (error.response?.status === 401 && !original._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          queue.push(() => resolve(api(original)));
        });
      }

      original._retry = true;
      isRefreshing = true;

      try {
        await api.post('/auth/refresh');
        processQueue(null);
        return api(original);
      } catch (refreshError) {
        processQueue(refreshError as AxiosError);
        if (typeof window !== 'undefined') window.location.href = '/login';
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);
