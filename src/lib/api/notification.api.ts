import { apiClient } from './client';
import { ApiResponse, PaginationMeta } from '@/types/api.types';
import { Notification } from '@/types/notification.types';

export interface NotificationListResponse {
  notifications: Notification[];
  meta: PaginationMeta & { unreadCount?: number };
}

export const notificationApi = {
  getAll: (params?: Record<string, unknown>) =>
    apiClient.get<ApiResponse<Notification[]>>('/notifications', { params }),

  markAsRead: (id: string) =>
    apiClient.patch<ApiResponse<Notification>>(`/notifications/${id}/read`),

  markAllAsRead: () =>
    apiClient.patch<ApiResponse<{ modifiedCount: number }>>('/notifications/read-all'),

  delete: (id: string) =>
    apiClient.delete<ApiResponse>(`/notifications/${id}`),
};
