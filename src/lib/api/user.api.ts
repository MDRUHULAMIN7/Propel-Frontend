import { apiClient } from './client';
import { ApiResponse } from '@/types/api.types';
import { AuthUser, UserRole } from '@/types/auth.types';

export const userApi = {
  getAll: () =>
    apiClient.get<ApiResponse<AuthUser[]>>('/users'),

  getById: (id: string) =>
    apiClient.get<ApiResponse<AuthUser>>(`/users/${id}`),

  updateRole: (id: string, role: UserRole) =>
    apiClient.patch<ApiResponse<AuthUser>>(`/users/${id}/role`, { role }),

  delete: (id: string) =>
    apiClient.delete<ApiResponse>(`/users/${id}`),
};
