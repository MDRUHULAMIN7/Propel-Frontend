import { apiClient } from './client';
import {
  LoginPayload, RegisterPayload,
  DemoLoginPayload, AuthUser,
} from '@/types/auth.types';
import { ApiResponse } from '@/types/api.types';

export const authApi = {
  login: (payload: LoginPayload) =>
    apiClient.post<ApiResponse<AuthUser>>('/auth/login', payload),

  register: (payload: RegisterPayload) =>
    apiClient.post<ApiResponse<AuthUser>>('/auth/register', payload),

  demoLogin: (payload: DemoLoginPayload) =>
    apiClient.post<ApiResponse<AuthUser>>('/auth/demo-login', payload),

  logout: () =>
    apiClient.post<ApiResponse>('/auth/logout'),

  getMe: () =>
    apiClient.get<ApiResponse<AuthUser>>('/auth/me'),

  refreshToken: () =>
    apiClient.post<ApiResponse>('/auth/refresh-token'),
};
