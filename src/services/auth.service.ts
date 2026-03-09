import { api } from './api';
import type { User } from '@/types';

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export const authService = {
  register: (data: RegisterPayload) =>
    api.post<{ message: string; user: User }>('/auth/register', data),

  login: (data: LoginPayload) =>
    api.post<{ message: string }>('/auth/login', data),

  logout: () => api.post<{ message: string }>('/auth/logout'),

  refresh: () => api.post<{ message: string }>('/auth/refresh'),
};
